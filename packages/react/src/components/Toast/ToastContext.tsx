import { createContext, PropsWithChildren, useContext, useMemo, useRef, useState } from 'react';
import { Toast, Toaster } from './Toast.types';
import { noop } from 'es-toolkit';

const initialState: { toasts: Toast[]; toaster: Toaster } = {
  toasts: [],
  toaster: {
    success: noop,
    error: noop,
    info: noop,
    warning: noop,
    loading: noop,
  },
};

const ToastContext = createContext<{ toasts: Toast[]; toaster: Toaster }>(initialState);

export function ToastContextProvider({ children }: PropsWithChildren) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<number[]>([]);
  const toaster: Toaster = useMemo(
    () => ({
      success: (message) => addToast({ type: 'success', message }),
      error: (message) => addToast({ type: 'error', message }),
      info: (message) => addToast({ type: 'info', message }),
      warning: (message) => addToast({ type: 'warning', message }),
      loading: (message) => addToast({ type: 'loading', message }),
    }),
    [],
  );

  const addToast = (toast: Toast) => {
    setToasts((prev) => prev.slice(-2).concat(toast));
    timers.current.push(
      setTimeout(() => {
        setToasts((prev) => {
          const index = prev.indexOf(toast);
          prev[index].className = 'inactive';
          return [...prev];
        });
      }, 2000),
    );
  };

  return <ToastContext.Provider value={{ toasts, toaster }}>{children}</ToastContext.Provider>;
}

export const useToast = () => {
  return useContext(ToastContext);
};
