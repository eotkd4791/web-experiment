import { createContext, PropsWithChildren, useCallback, useContext, useMemo, useState } from 'react';
import { Toaster, ToastType } from './Toast.types';

interface Toast {
  type: ToastType;
  message: string;
  goneAfter: number;
}

const initialState: { toast: Array<Toast>; toaster: Toaster } = {
  toast: [],
  toaster: {
    success: noop,
    error: noop,
    info: noop,
    warning: noop,
    loading: noop,
  },
};

function noop(): void {}

const ToastContext = createContext<{ toast: Array<Toast>; toaster: Toaster }>(initialState);

export function ToastContextProvider({
  max,
  duration,
  children,
}: PropsWithChildren<{ max: number; duration: number }>) {
  const [toast, _setToast] = useState<Toast[]>([]);

  const toaster: Toaster = useMemo(
    () => ({
      success: (message) => addToast({ type: 'success', message, goneAfter: 100 + duration }),
      error: (message) => addToast({ type: 'error', message, goneAfter: 100 + duration }),
      info: (message) => addToast({ type: 'info', message, goneAfter: 100 + duration }),
      warning: (message) => addToast({ type: 'warning', message, goneAfter: 100 + duration }),
      loading: (message) => addToast({ type: 'loading', message, goneAfter: 100 + duration }),
    }),
    [],
  );

  const addToast = useCallback((toast: Toast) => {
    _setToast((prev) => [...prev.slice(1, -(max - 1)), toast]);
  }, []);

  return <ToastContext.Provider value={{ toast, toaster }}>{children}</ToastContext.Provider>;
}

export const useToastContext = () => {
  return useContext(ToastContext);
};
