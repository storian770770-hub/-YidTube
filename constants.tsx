
import React from 'react';
import { Video, Short, Category, Singer, Comment } from './types';
import { 
  Home, 
  Film, 
  PlaySquare, 
  Clock, 
  Music, 
  BookOpen, 
  Users, 
  History,
  TrendingUp,
  Baby,
  Mic2
} from 'lucide-react';

export const MOCK_COMMENTS: Comment[] = [
  { id: 'c1', userName: 'אברהם כ.', text: 'יישר כח! שיעור נפלא מאוד.', date: 'לפני שעה', likes: 12 },
  { id: 'c2', userName: 'מוישי', text: 'הלחן הזה פשוט מרגש, מחכה לדיסק המלא.', date: 'לפני 3 שעות', likes: 5 },
  { id: 'c3', userName: 'משתמש אנונימי', text: 'תודה על התוכן הכשר והנקי.', date: 'אתמול', likes: 24 },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'בית', icon: <Home className="w-5 h-5" /> },
  { id: 'shorts', label: 'קוסשר-שורטס', icon: <Film className="w-5 h-5" /> },
  { id: 'singers', label: 'עולם המוזיקה', icon: <Mic2 className="w-5 h-5" /> },
  { id: 'subscriptions', label: 'מינויים', icon: <Users className="w-5 h-5" /> },
];

export const LIBRARY_ITEMS = [
  { id: 'library', label: 'ספרייה', icon: <PlaySquare className="w-5 h-5" /> },
  { id: 'history', label: 'היסטוריה', icon: <History className="w-5 h-5" /> },
  { id: 'watch-later', label: 'לצפייה מאוחרת', icon: <Clock className="w-5 h-5" /> },
];

export const CATEGORIES_ITEMS = [
  { id: 'all', label: 'הכל', icon: null },
  { id: 'torah', label: 'שיעורי תורה', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'music', label: 'מוזיקה', icon: <Music className="w-4 h-4" /> },
  { id: 'kids', label: 'ילדים', icon: <Baby className="w-4 h-4" /> },
  { id: 'trending', label: 'מגמות', icon: <TrendingUp className="w-4 h-4" /> },
];

export const MOCK_SINGERS: Singer[] = [
  { id: 'fried', name: 'אברהם פריד', image: 'https://picsum.photos/seed/fried/300/300', subscribers: '450K', genre: 'חסידי אותנטי' },
  { id: 'kempe', name: 'נפתלי קמפה', image: 'https://picsum.photos/seed/kempe/300/300', subscribers: '180K', genre: 'ישיבתי רגש' },
  { id: 'hill', name: 'ארי היל', image: 'https://picsum.photos/seed/arihill/300/300', subscribers: '120K', genre: 'פופ חסידי' },
  { id: 'friedman', name: 'שמחה פרידמן', image: 'https://picsum.photos/seed/simcha/300/300', subscribers: '95K', genre: 'אנרגטי/חבד' },
  { id: 'sukkot', name: 'שמוליק סוכות', image: 'https://picsum.photos/seed/shmulik/300/300', subscribers: '60K', genre: 'רגש ונשמה' },
];

export const MOCK_VIDEOS: Video[] = [
  {
    id: '1',
    title: 'שיעור דף היומי - מסכת בבא מציעא דף כ"ה',
    thumbnail: 'https://picsum.photos/seed/torah1/640/360',
    author: 'הרב זמיר כהן',
    views: '15K צפיות',
    uploadedAt: 'לפני יומיים',
    duration: '45:20',
    category: Category.TORAH,
    description: 'שיעור מעמיק ומרתק על הסוגיות המרכזיות בדף היומי.',
    comments: MOCK_COMMENTS
  },
  {
    id: '2',
    title: 'מרדכי בן דוד - הופעה חיה בירושלים',
    thumbnail: 'https://picsum.photos/seed/music1/640/360',
    author: 'מוזיקה יהודית',
    views: '120K צפיות',
    uploadedAt: 'לפני שבוע',
    duration: '06:15',
    category: Category.MUSIC,
    description: 'הביצוע המרגש של גדול הזמר היהודי.',
    comments: MOCK_COMMENTS
  },
  {
    id: 'm1',
    title: 'אברהם פריד - "אבוני מלכנו" (לייב)',
    thumbnail: 'https://picsum.photos/seed/fried2/640/360',
    author: 'אברהם פריד',
    views: '1M צפיות',
    uploadedAt: 'לפני חודש',
    duration: '04:50',
    category: Category.MUSIC,
    description: 'ביצוע מרגש לשיר המיתולוגי.',
    comments: MOCK_COMMENTS
  }
];

export const MOCK_SHORTS: Short[] = [
  {
    id: 's1',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    author: 'הרב יצחק יוסף',
    title: 'ווארט קצר לפרשה',
    likes: '1.2K',
    commentsCount: '45',
    comments: MOCK_COMMENTS
  },
  {
    id: 's2',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    author: 'אברהם פריד',
    title: 'טיפ לשירה נכונה',
    likes: '3.5K',
    commentsCount: '120',
    comments: MOCK_COMMENTS
  }
];
