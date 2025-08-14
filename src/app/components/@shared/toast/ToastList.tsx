'use client';

import { useToastStore } from '@/stores/useToastStore';
import Toast from './Toast';

export default function ToastList() {
  const toastList = useToastStore((state) => state.toastList);

  return (
    <div className="toast-z-index pointer-events-none fixed left-1/2 top-[50px] flex w-max -translate-x-1/2 flex-col items-center gap-5">
      {toastList.map((toast) => (
        <Toast key={toast.id} id={toast.id} type={toast.type} message={toast.message} />
      ))}
    </div>
  );
}
