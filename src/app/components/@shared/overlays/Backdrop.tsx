interface BackDropProps {
  onClose: () => void;
}

export default function BackDrop({ onClose }: BackDropProps) {
  return (
    <div
      onClick={onClose}
      className={'backdrop-z-index fixed left-0 top-0 z-10 h-dvh w-dvw bg-[rgb(0,0,0,0.3)]'}
    />
  );
}
