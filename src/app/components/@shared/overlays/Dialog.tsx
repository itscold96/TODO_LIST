import { ReactNode } from 'react';
import OverlayFrame from './OverlayFrame';

interface DialogProps {
  isDialogOpen: boolean;
  message: string;
  onOuterClick: () => void;
  children: ReactNode;
}

export default function Dialog({ isDialogOpen, children, message, onOuterClick }: DialogProps) {
  return (
    <OverlayFrame isShow={isDialogOpen} onClose={onOuterClick} exitDelay={190}>
      <div
        className={
          'flex w-fit max-w-[calc(100dvw*0.8)] flex-col items-center justify-center gap-6 px-20 py-3'
        }
      >
        <p className={'text-bold-22'}>{message}</p>
        <div className={'flex w-full justify-center gap-6 text-semiBold-18'}>{children}</div>
      </div>
    </OverlayFrame>
  );
}
