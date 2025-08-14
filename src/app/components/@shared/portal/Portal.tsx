'use client';

import { ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface PortalProps {
  children: ReactNode;
  elementId: string;
}

export default function Portal({ children, elementId }: PortalProps) {
  const [portalElement, setPortalElement] = useState<Element | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // SSR 방어
      setPortalElement(document.getElementById(elementId));
    }
  }, [elementId]);

  if (!portalElement) {
    return null; // 서버 사이드 렌더링 방지
  }

  return createPortal(<>{children}</>, portalElement);
}
