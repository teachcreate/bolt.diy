export type Tool = {
  id: string;
  title: string;
  price: number;
  rating: number;
  reviews: number;
  creator: { name: string; avatar: string };
  image: string;
  demo?: string;
};

export const tools: Tool[] = [
  {
    id: 'qotd-space',
    title: 'QOTD Attendance Tracker Space',
    price: 9,
    rating: 4.8,
    reviews: 128,
    creator: { name: 'Reijo', avatar: 'https://i.pravatar.cc/64?img=13' },
    image: 'https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=1200&auto=format&fit=crop',
    demo: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  },
  {
    id: 'lesson-bingo',
    title: 'Lesson Plan Bingo Generator',
    price: 5,
    rating: 4.6,
    reviews: 64,
    creator: { name: 'Maya', avatar: 'https://i.pravatar.cc/64?img=32' },
    image: 'https://images.unsplash.com/photo-1600267175163-3e47637b0b8d?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'flash-cards',
    title: 'Flash Cards Studio',
    price: 12,
    rating: 4.9,
    reviews: 201,
    creator: { name: 'Alex', avatar: 'https://i.pravatar.cc/64?img=11' },
    image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1200&auto=format&fit=crop',
    demo: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  },
];
