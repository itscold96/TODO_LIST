import { PORTAL_ID_TOAST } from '@/constants/portalIds';
import Portal from '../overlays/Portal';
import ToastList from '../toast/ToastList';

export default function ToastProvider() {
  return (
    <Portal elementId={PORTAL_ID_TOAST}>
      <ToastList />
    </Portal>
  );
}
