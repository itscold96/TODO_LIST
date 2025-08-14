interface LoaderProps {
  loadingText: string;
}

export default function Loader({ loadingText }: LoaderProps) {
  return (
    <div
      className={
        'flex h-full w-full animate-pulse items-center justify-center text-bold-28 text-violet-400'
      }
    >
      {loadingText}
    </div>
  );
}
