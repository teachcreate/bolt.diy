import type { ReactNode } from 'react';
import { createContext, useContext, useMemo, useState } from 'react';

export type CartItem = { id: string; title: string; price: number; image?: string; qty: number };

type CartContextValue = {
  items: CartItem[];
  add: (item: Omit<CartItem, 'qty'>, qty?: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: number;
  total: number;
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function TcCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      add: (item, qty = 1) => {
        setItems((prev) => {
          const existing = prev.find((p) => p.id === item.id);

          if (existing) {
            return prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + qty } : p));
          }

          return [...prev, { ...item, qty }];
        });
      },
      remove: (id) => setItems((prev) => prev.filter((p) => p.id !== id)),
      clear: () => setItems([]),
      count: items.reduce((acc, it) => acc + it.qty, 0),
      total: items.reduce((acc, it) => acc + it.qty * it.price, 0),
      isOpen,
      openDrawer: () => setOpen(true),
      closeDrawer: () => setOpen(false),
    }),
    [items, isOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useTCCart(): CartContextValue {
  const ctx = useContext(CartContext);

  if (!ctx) {
    throw new Error('useTCCart must be used within TCCartProvider');
  }

  return ctx;
}
