export enum Category {
  NATIONAL = 'জাতীয়',
  POLITICS = 'রাজনীতি',
  INTERNATIONAL = 'আন্তর্জাতিক',
  SPORTS = 'খেলাধুলা',
  ENTERTAINMENT = 'বিনোদন',
  TECH = 'প্রযুক্তি',
  OPINION = 'মতামত'
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  author: string;
  publishedAt: string; // ISO string
  imageUrl: string;
  isBreaking?: boolean;
  views: number;
  tags: string[];
}

export interface Comment {
  id: string;
  articleId: string;
  user: string;
  text: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  role: 'admin' | 'reader';
}