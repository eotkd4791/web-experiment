import { Position } from './Toast.types';

export function ToastPortal({ position }: { position: Position }) {
  return (
    <aside id="toast-container" className={`fixed ${positionStyle[position]}`}>
      {}
    </aside>
  );
}

const positionStyle: Record<Position, string> = {
  ['top-left']: 'top-4 left-4',
  ['top-right']: 'top-4 right-4',
  ['bottom-left']: 'bottom-4 left-4',
  ['bottom-right']: 'bottom-4 right-4',
} as const;
