import { ReactNode } from 'react';
import Image from 'next/image';
import iconSuccess from '@/images/icons/icon-success.svg';
import iconWarn from '@/images/icons/icon-warn.svg';
import iconError from '@/images/icons/icon-error.svg';
import { IToast, ToastType } from '@/types/toast';
import clsx from 'clsx';
import { useToastAction } from '@/stores/actions/useToastAction';
import { useTemporalDisplay } from '@/hooks/useTemporalDisplay';

const DURATION = 2.5 * 1000; // 토스트 유지 시간
const EXIT_ANIMATION_DELAY = 500; // 자연스러운 삭제 애니메이션을 위한 언마운트 유예 시간 0.5초

type ToastProps = IToast;

export default function Toast({ id, type, message }: ToastProps) {
  const { removeToast } = useToastAction();
  const { isExitAnimating } = useTemporalDisplay({
    onUnmount: () => removeToast(id),
    duration: DURATION,
    delay: EXIT_ANIMATION_DELAY,
  });

  return (
    <div
      className={clsx(
        'w-fit max-w-[90dvw] rounded-xl px-4 py-3 text-xs font-bold shadow-md ring-[2px] ring-inset md:text-lg',
        {
          'bg-violet-50 text-violet-400 ring-violet-400': type === 'success',
          'bg-white text-yellow-500 ring-yellow-500': type === 'warn',
          'bg-red-50 text-red-500 ring-red-500': type === 'error',
          'animate-fade-in-top': !isExitAnimating,
          'animate-fade-out': isExitAnimating,
        },
      )}
    >
      <div className="flex w-full items-center gap-1.5">
        {ToastIcon[type]}
        <p className="overflow-hidden text-ellipsis whitespace-nowrap">{message}</p>
      </div>
    </div>
  );
}

const ToastIcon: Record<ToastType, ReactNode> = {
  success: (
    <Image
      src={iconSuccess}
      alt="성공 메시지 아이콘"
      height={25}
      width={25}
      className="filter-violet-400 toast-layout"
      priority
    />
  ),
  warn: (
    <Image
      src={iconWarn}
      alt="경고 메시지 아이콘"
      height={25}
      width={25}
      className="filter-yellow toast-layout"
      priority
    />
  ),
  error: (
    <Image
      src={iconError}
      alt="실패 메시지 아이콘"
      className="toast-layout"
      height={25}
      width={25}
      priority
    />
  ),
};
