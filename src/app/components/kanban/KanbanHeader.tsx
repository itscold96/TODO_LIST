import PlusIcon from '../icons/PlusIcon';

interface KanbanHeaderProps {
  title: string;
  caption: string;
  buttonText: string;
  createNewBoard: () => void;
}

export default function KanbanHeader({
  title,
  caption,
  buttonText,
  createNewBoard,
}: KanbanHeaderProps) {
  return (
    <div className={'flex grow-0 flex-col gap-4 px-10 pb-3 pt-10'}>
      {/* TODO 페이지 타이틀 */}
      <header className={'flex-col gap-3'}>
        <h1 className={'text-bold-35'}>{title}</h1>
        <p className={'text-semiBold-20'}>{caption}</p>
      </header>

      {/* 보드 추가 버튼  */}
      <button onClick={createNewBoard} className={'secondary-button with-icon-button w-fit'}>
        <PlusIcon /> {buttonText}
      </button>
    </div>
  );
}
