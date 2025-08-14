import PortalDivider from '../portal/PortalDivider';
import ToastProvider from './ToastProvider';

interface ProvidersProps {
  children: React.ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <>
      <ToastProvider />
      <PortalDivider />
      {children}
    </>
  );
}
