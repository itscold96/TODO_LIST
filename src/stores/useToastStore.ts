import { IToastStore } from '@/types/toast';
import { nanoid } from 'nanoid';
import { create } from 'zustand';

export const useToastStore = create<IToastStore>((set) => ({
  toastList: [],
  action: {
    addToast: (newToast) => {
      set((prevToastList) => {
        return { toastList: [{ ...newToast, id: nanoid() }, ...prevToastList.toastList] };
      });
    },
    removeToast: (id) => {
      set((prevToastList) => {
        return { toastList: prevToastList.toastList.filter((toast) => toast.id !== id) };
      });
    },
  },
}));
