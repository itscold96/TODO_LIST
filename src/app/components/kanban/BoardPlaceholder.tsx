interface IBoardPlaceholder {
  createNewBoard: () => void;
}

export default function BoardPlaceholder({ createNewBoard }: IBoardPlaceholder) {
  return (
    <div
      className={
        'animate-fade-in-1s flex h-[85%] w-full flex-col items-center justify-center gap-2 text-black-32'
      }
    >
      <p>지금 보드를 추가하고</p>
      <p>새로운 일을 시작해보세요!</p>
      <button className={'primary-button text-bold-24 mt-3 px-4 py-3'} onClick={createNewBoard}>
        시작하기
      </button>
    </div>
  );
}
