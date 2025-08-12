export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  slug: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  featuredImage?: string;
  tags: string[];
  category: string;
  publishedAt: string;
  updatedAt: string;
  isPublished: boolean;
}

export interface Page {
  id: string;
  title: string;
  content: string;
  slug: string;
  metaTitle?: string;
  metaDescription?: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface Subscription {
  email: string;
}

export interface UIState {
  theme: 'light' | 'dark' | 'system';
  sidebarOpen: boolean;
  isLoading: boolean;
  notifications: Notification[];
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  code: string;
  details?: Record<string, any>;
}
