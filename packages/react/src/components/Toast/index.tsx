import { PropsWithChildren } from 'react';
import { ToastContextProvider } from './ToastContext';
import { ToastPortal } from './ToastPortal';

export function ToastProvider({ children }: PropsWithChildren) {
  return (
    <ToastContextProvider>
      {children}
      <ToastPortal />
    </ToastContextProvider>
  );
}
