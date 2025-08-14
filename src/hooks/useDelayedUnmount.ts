import { useEffect } from 'react';
import { useToggle } from './useToggle';

/**
 * 모달, 다이얼로그 등 언마운트 전에 삭제 애니메이션을 표출해야 하는 상황에서 사용하는 커스텀훅
 * 실제 언마운트 여부를 반환
 */

export const useDelayedUnmount = (isShow: boolean, delay: number) => {
  const {
    isToggled: isUnmount,
    enable: enableUnmount,
    disable: disableUnmount,
  } = useToggle(!isShow);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isShow) {
      disableUnmount();
    } else {
      // 바로 언마운트 되면 닫히는 애니메이션을 보여줄 수 없으므로,
      // isShow가 false가 되면 애니메이션 시간동안 언마운트를 딜레이한다.
      timer = setTimeout(() => enableUnmount(), delay);
    }

    return () => clearTimeout(timer); // 중복 타이머 세팅으로 의도치않은 에러를 막기 위한 클린업 함수
  }, [isShow]);

  return { isUnmount };
};
