import { PropsWithChildren } from 'react';
import { Position } from './Toast.types';
import { ToastContextProvider } from './ToastContext';

export function ToastProvider({
  children,
  position = 'bottom-right',
  max = 3,
  duration = 2000,
}: PropsWithChildren<{
  position?: Position;
  max?: number;
  duration?: number;
}>) {
  return (
    <ToastContextProvider max={max} duration={duration}>
      {children}
      {/* portal */}
    </ToastContextProvider>
  );
}
