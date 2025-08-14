import { ReactNode } from 'react';
import BackDrop from './Backdrop';
import clsx from 'clsx';
import { useDelayedUnmount } from '@/hooks/useDelayedUnmount';

interface OverlayFrameProps {
  isShow: boolean;
  onClose: () => void;
  backdropClassName?: string;
  exitDelay: number;
  children: ReactNode;
}

export default function OverlayFrame({ isShow, onClose, exitDelay, children }: OverlayFrameProps) {
  const { isUnmount } = useDelayedUnmount(isShow, exitDelay);

  return (
    <>
      {!isUnmount && (
        <div
          className={clsx('animate-fade-in', {
            'animate-fade-out-fast': !isShow,
          })}
        >
          <BackDrop onClose={onClose} />
          <div
            className={'overlay-z-index fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'}
          >
            <div className={'rounded-2xl border-2 border-violet-400 bg-white p-5'}>{children}</div>
          </div>
        </div>
      )}
    </>
  );
}
