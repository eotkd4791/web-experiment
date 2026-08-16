export interface Toaster {
  success(message: string): void;
  error(message: string): void;
  warning(message: string): void;
  info(message: string): void;
  loading(message: string): void;
}

export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading';

export type Position = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
