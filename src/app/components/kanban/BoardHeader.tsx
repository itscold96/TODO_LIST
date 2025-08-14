import clsx from 'clsx';
import { ChangeEvent, KeyboardEvent } from 'react';
import TrashIcon from '../icons/TrashIcon';

interface BoardHeaderProps {
  incompleteTaskCount: number;
  boardTitle: string;
  boardId: string;
  isBoardEditing: boolean;
  enableBoardEditing: () => void;
  disableBoardEditing: () => void;
  updateBoard: (id: string, value: string) => void;
  deleteBoard: (id: string) => void;
}

export default function BoardHeader({
  boardTitle,
  incompleteTaskCount,
  boardId,
  isBoardEditing,
  deleteBoard,
  disableBoardEditing,
  enableBoardEditing,
  updateBoard,
}: BoardHeaderProps) {
  const handleKeyDown = (event: KeyboardEvent) => {
    const input = event.target as HTMLInputElement;
    // 엔터키 누르면 포커스 해제
    // 한글 중복 입력 이슈를 해결하기 위해, 자모 조합중인 문자는 반영하지 않도록 함
    if (!event.nativeEvent.isComposing && event.key === 'Enter') {
      input.blur();
      disableBoardEditing();
    }
  };

  const handleInputValueChange = (event: ChangeEvent) => {
    const { value } = event.target as HTMLInputElement;

    updateBoard(boardId, value);
  };

  return (
    <header className={'flex flex-col gap-2'}>
      {/* TODO Task 개수 */}
      <p className={'w-fit rounded-full bg-violet-400 px-3 py-1 text-bold-18 text-white'}>
        To-Do {incompleteTaskCount}개
      </p>

      {/* 보드 타이틀 */}
      <div className={'flex w-full items-center justify-between gap-3'}>
        <input
          value={boardTitle}
          onChange={handleInputValueChange}
          onKeyDown={handleKeyDown}
          onClick={enableBoardEditing}
          onBlur={disableBoardEditing}
          placeholder={'새로운 보드의 이름을 지어주세요!'}
          maxLength={14}
          className={clsx(
            'w-[330px] rounded-xl bg-transparent px-2 py-3 text-bold-22 outline-none ring-inset transition-all duration-300 focus:ring-2 focus:ring-violet-400',
            { 'cursor-pointer': !isBoardEditing, 'cursor-text': isBoardEditing },
          )}
        />
        <button
          onClick={() => deleteBoard(boardId)}
          className={'stroke-[2px] text-violet-400 opacity-60 hover:opacity-100'}
        >
          <TrashIcon />
        </button>
      </div>
    </header>
  );
}
