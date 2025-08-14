export type ToastType = 'success' | 'warn' | 'error';

export interface IToast {
  id: string;
  type: ToastType;
  message: string;
}

export interface IToastStore {
  toastList: IToast[];
  action: {
    addToast: ({ type, message }: Omit<IToast, 'id'>) => void;
    removeToast: (id: string) => void;
  };
}
