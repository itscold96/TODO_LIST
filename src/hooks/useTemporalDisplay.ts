import { useToggle } from './useToggle';
import { useEffect } from 'react';

/**
 * 토스트와 같이 컴포넌트가 일정 시간 동안 표출 후 자동으로 사라지는 상황에서 사용하는 커스텀훅
 * 삭제 애니메이션을 진행해도 되는지 여부를 반환
 */

interface IUseTemporalDisplayParams {
  onUnmount?: () => void;
  duration: number;
  delay: number;
}

export const useTemporalDisplay = ({ duration, delay, onUnmount }: IUseTemporalDisplayParams) => {
  const { isToggled: isExitAnimating, enable: enableExitAnimating } = useToggle();

  useEffect(() => {
    const timerId = setTimeout(() => {
      if (onUnmount) {
        // 언마운트 시 실행되어야 할 로직이 있다면 실행
        onUnmount();
      }
    }, duration);

    const exitTimerId = setTimeout(() => {
      enableExitAnimating();
    }, duration - delay);

    return () => {
      clearTimeout(timerId);
      clearTimeout(exitTimerId);
    };
  }, []);

  return {
    isExitAnimating,
  };
};
