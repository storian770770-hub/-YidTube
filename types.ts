
export enum Category {
  TORAH = 'תורה ושיעורים',
  MUSIC = 'מוזיקה יהודית',
  KIDS = 'ילדים',
  HALACHA = 'הלכה',
  HISTORY = 'היסטוריה יהודית',
  NEWS = 'חדשות המגזר',
}

export interface Comment {
  id: string;
  userName: string;
  text: string;
  date: string;
  likes: number;
}

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  author: string;
  views: string;
  uploadedAt: string;
  duration: string;
  category: Category;
  description: string;
  comments?: Comment[];
}

export interface Singer {
  id: string;
  name: string;
  image: string;
  subscribers: string;
  genre: string;
}

export interface Short {
  id: string;
  videoUrl: string;
  author: string;
  title: string;
  likes: string;
  commentsCount: string;
  comments?: Comment[];
}

export type ViewMode = 'home' | 'shorts' | 'library' | 'subscriptions' | 'search' | 'profile' | 'singers';

export interface User {
  id: string;
  name: string;
  contact: string;
  authMethod: 'email' | 'phone';
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
}
