import { useToast } from '@/components/Toast/ToastContext';

export default function ExampleDesignToast() {
  const { toaster } = useToast();
  return (
    <div className="flex gap-x-4 p-8">
      <button
        className="bg-primary w-40 h-12 rounded"
        id="success"
        onClick={() => toaster.success('성공!!!')}
      >
        success
      </button>
      <button className="bg-secondary w-40 h-12 rounded" id="error" onClick={() => toaster.error('에러ㅜㅜ')}>
        error
      </button>
    </div>
  );
}
