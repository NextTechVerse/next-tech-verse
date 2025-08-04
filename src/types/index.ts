export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  summary: string;
  category: ArticleCategory;
  image: string;
  publishedAt: Date;
  author: string;
  tags: string[];
}

export type ArticleCategory = 'products' | 'innovation' | 'research' | 'technology' | 'news' | 'ai';

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}