import { useState } from 'react';
import { useToggle } from './useToggle';

type ResolveFunction = (value: boolean) => void;

export const useDialog = () => {
  const {
    isToggled: isDialogOpen,
    enable: enableDialogOpen,
    disable: disableDialogOpen,
  } = useToggle();
  const [dialogMessage, setDialogMessage] = useState('');
  const [resolver, setResolver] = useState<ResolveFunction | null>(null);

  const dialog = (message: string) => {
    enableDialogOpen();
    setDialogMessage(message);

    return new Promise((resolve) => {
      // ok 또는 cancel 클릭 전까지 pending 상태로 유지
      setResolver(() => resolve);
    });
  };

  const releaseResolver = (value: boolean) => {
    if (resolver) {
      resolver(value);
    }
    disableDialogOpen();
  };

  const confirmDialog = () => {
    releaseResolver(true);
  };

  const cancelDialog = () => {
    releaseResolver(false);
  };

  return {
    isDialogOpen,
    dialog,
    dialogMessage,
    confirmDialog,
    cancelDialog,
  };
};
