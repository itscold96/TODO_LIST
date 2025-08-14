import { useCallback, useState } from 'react';

export const useToggle = (initialValue: boolean = false) => {
  const [isToggled, setIsToggled] = useState(initialValue);

  const toggle = useCallback(() => {
    setIsToggled((prevState) => !prevState);
  }, []);

  const enable = useCallback(() => {
    setIsToggled(true);
  }, []);

  const disable = useCallback(() => {
    setIsToggled(false);
  }, []);

  return {
    isToggled,
    toggle,
    enable,
    disable,
  };
};
