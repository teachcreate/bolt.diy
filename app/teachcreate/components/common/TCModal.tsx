import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { createPortal } from 'react-dom';

type TCModalProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  width?: number | string;
  maxHeight?: number | string;
  ariaLabel?: string;

  /** If true, push a history state so browser back closes the modal (Dribbble-like). */
  useHistory?: boolean;

  /** Query param key to append when open if useHistory is enabled. Default: "modal". */
  historyKey?: string;

  /** Optional element to focus when modal opens. Defaults to modal container. */
  initialFocusRef?: RefObject<HTMLElement>;
};

/**
 * Dribbble-like modal with:
 * - Portal rendering above app
 * - Fade+blur overlay and subtle scale-in content animation
 * - Body scroll locking
 * - ESC/backdrop close
 * - Optional back-button support via history state
 * - Basic focus management
 */
export function TcModal({
  open,
  onClose,
  children,
  width = 'min(1100px, 96vw)',
  maxHeight = '90vh',
  ariaLabel,
  useHistory = false,
  historyKey = 'modal',
  initialFocusRef,
}: TCModalProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocused = useRef<Element | null>(null);
  const pushedStateToken = useRef<string | null>(null);
  const didAdjustUrl = useRef<boolean>(false);
  const [shouldRender, setShouldRender] = useState<boolean>(open);
  const [visible, setVisible] = useState<boolean>(false);

  const portalTarget = useMemo(() => {
    if (typeof document === 'undefined') {
      return null;
    }

    const el = document.createElement('div');
    el.setAttribute('data-tc-modal-root', '');

    return el;
  }, []);

  // Append portal root
  useEffect(() => {
    if (!portalTarget || typeof document === 'undefined') {
      return;
    }

    document.body.appendChild(portalTarget);

    return () => {
      try {
        document.body.removeChild(portalTarget);
      } catch {}
    };
  }, [portalTarget]);

  // Handle mount/unmount animation presence
  useEffect(() => {
    if (open) {
      setShouldRender(true);
      requestAnimationFrame(() => setVisible(true));
    } else if (shouldRender) {
      setVisible(false);

      const t = setTimeout(() => setShouldRender(false), 180);

      return () => clearTimeout(t);
    }
  }, [open]);

  // Body scroll locking to prevent background scroll/jank
  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    if (!open) {
      return;
    }

    const body = document.body;
    const html = document.documentElement;
    previouslyFocused.current = document.activeElement;

    const scrollBarWidth = window.innerWidth - html.clientWidth;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;

    body.style.overflow = 'hidden';

    if (scrollBarWidth > 0) {
      body.style.paddingRight = `${scrollBarWidth}px`;
    }

    // Focus
    const toFocus = initialFocusRef?.current ?? containerRef.current;
    toFocus?.focus({ preventScroll: true });

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;

      if (previouslyFocused.current instanceof HTMLElement) {
        previouslyFocused.current.focus?.({ preventScroll: true });
      }
    };
  }, [open, initialFocusRef]);

  // Keyboard: ESC to close
  useEffect(() => {
    if (!open || typeof document === 'undefined') {
      return;
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKey);

    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // History integration (optional)
  useEffect(() => {
    if (!useHistory || typeof window === 'undefined') {
      return;
    }

    const token = Math.random().toString(36).slice(2);
    const url = new URL(window.location.href);

    const pushStateForOpen = () => {
      if (!open) {
        return;
      }

      pushedStateToken.current = token;

      if (!url.searchParams.get(historyKey)) {
        url.searchParams.set(historyKey, '1');
        didAdjustUrl.current = true;
      }

      window.history.pushState({ __tcModal: token }, '', url.toString());
    };

    const onPopState = (e: PopStateEvent) => {
      const stateToken = (e.state && e.state.__tcModal) as string | undefined;

      if (open) {
        // If we go back to the state we pushed, close the modal
        if (stateToken === pushedStateToken.current) {
          onClose();
        } else if (!url.searchParams.get(historyKey)) {
          onClose();
        }
      }
    };

    if (open) {
      pushStateForOpen();
    }

    window.addEventListener('popstate', onPopState);

    return () => window.removeEventListener('popstate', onPopState);
  }, [open, useHistory, historyKey, onClose]);

  // Remove query param on close (if we added it)
  useEffect(() => {
    if (!useHistory || typeof window === 'undefined') {
      return;
    }

    if (!open && didAdjustUrl.current) {
      const url = new URL(window.location.href);
      url.searchParams.delete(historyKey);
      window.history.replaceState(window.history.state, '', url.toString());
      didAdjustUrl.current = false;
      pushedStateToken.current = null;
    }
    
    return undefined;
  }, [open, useHistory, historyKey]);

  // Render nothing if closed
  if (!shouldRender || !portalTarget) {
    return null;
  }

  // Styles/animation tokens
  const overlayStyle: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.50)',
    backdropFilter: 'blur(2px)',
    opacity: visible ? 1 : 0,
    transition: 'opacity 160ms cubic-bezier(0.4, 0, 0.2, 1)',
  };

  const wrapperStyle: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    zIndex: 50,
  };

  const contentStyle: React.CSSProperties = {
    width,
    maxHeight,
    outline: 'none',
    transform: visible ? 'translateZ(0) scale(1)' : 'translateZ(0) scale(0.98)',
    opacity: visible ? 1 : 0,
    transition: 'transform 160ms cubic-bezier(0.4, 0, 0.2, 1), opacity 160ms cubic-bezier(0.4, 0, 0.2, 1)',
  };

  const handleBackdrop = () => onClose();
  const stop = (e: React.MouseEvent) => e.stopPropagation();

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={handleBackdrop}
      style={wrapperStyle}
      className="tc"
    >
      <div style={overlayStyle} />
      <div ref={containerRef} className="tc-card" tabIndex={-1} style={contentStyle} onClick={stop}>
        {children}
      </div>
    </div>,
    portalTarget,
  );
}
