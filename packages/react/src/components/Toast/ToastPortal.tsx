import { createPortal } from 'react-dom';
import { useToast } from './ToastContext';

export function ToastPortal() {
  const { toasts } = useToast();
  return (
    <>
      {createPortal(
        <aside
          id="toast-container"
          // onMouseEnter={() => toastObserver.pause()}
          // onMouseLeave={() => toastObserver.resume()}
        >
          <ol className="fixed bottom-4 right-4">
            {toasts.map((toast, index) => {
              return (
                <li className="rounded bg-secondary" key={`${toast.type}${toast.message}${index}`}>
                  <i>{toast.type}</i>
                  <h4>{toast.message}</h4>
                </li>
              );
            })}
          </ol>
        </aside>,
        document.body,
      )}
    </>
  );
}
