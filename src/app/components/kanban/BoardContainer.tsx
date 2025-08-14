'use client';

import { IBoard, ITask } from '@/types/kanban';
import { useMemo } from 'react';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { DND_BOARD_TYPE } from '@/constants/dnd';
import { CSS } from '@dnd-kit/utilities';
import PlusIcon from '../icons/PlusIcon';
import Task from './Task';
import clsx from 'clsx';
import { useToggle } from '@/hooks/useToggle';
import TaskPlaceholder from './TaskPlaceholder';
import BoardHeader from './BoardHeader';

interface BoardContainerProps {
  board: IBoard;
  taskList: ITask[];
  deleteBoard: (id: string) => void;
  updateBoard: (id: string, value: string) => void;
  createNewTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, value: string) => void;
  completeTask: (id: string) => void;
  restoreTask: (id: string) => void;
}

export default function BoardContainer({
  board,
  taskList,
  deleteBoard,
  updateBoard,
  createNewTask,
  deleteTask,
  updateTask,
  completeTask,
  restoreTask,
}: BoardContainerProps) {
  const incompleteTaskList = useMemo(
    () => taskList.filter((task) => task.isCompleted === false),
    [taskList],
  );
  const {
    isToggled: isBoardEditing,
    enable: enableBoardEditing,
    disable: disableBoardEditing,
  } = useToggle();
  const {
    isToggled: isTaskEditing,
    enable: enableTaskEditing,
    disable: disableTaskEditing,
  } = useToggle(); // 여러 할 일들 중에서 하나라도 편집중이라면 보드가 드래그되지 않도록 처리하기 위함

  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: board.id,
    data: { type: DND_BOARD_TYPE, [DND_BOARD_TYPE]: board },
    disabled: isBoardEditing || isTaskEditing, // 편집중에는 보드 및 태스크까지 드래그 되지 않도록 처리 <= 이 처리가 없다면 드래그해서 텍스트 탐색을 못함
  });

  const taskIdList = useMemo(() => taskList.map((task) => task.id), [taskList]);

  const dndStyle = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  // TODO: 토스트 추가
  // TODO: input, textarea 포커스 외에는 커서 포인터로 변경
  return (
    <div
      ref={setNodeRef} // dnd를 위한 ref
      {...attributes}
      {...listeners}
      style={dndStyle}
      className={clsx(
        'hover-top-elevation flex h-fit max-h-full w-[450px] min-w-[450px] transform cursor-grab flex-col gap-3 rounded-xl bg-kanbanBoardBackgroundColor p-5 hover:ring-1 hover:ring-inset hover:ring-violet-50',
        {
          'border-2 border-dashed border-violet-400 opacity-30': isDragging,
        },
      )}
    >
      {/* <div> */}
      {/* 보드 헤더 */}
      <BoardHeader
        boardId={board.id}
        boardTitle={board.title}
        incompleteTaskCount={incompleteTaskList.length}
        isBoardEditing={isBoardEditing}
        deleteBoard={deleteBoard}
        disableBoardEditing={disableBoardEditing}
        enableBoardEditing={enableBoardEditing}
        updateBoard={updateBoard}
      />

      {/* 할 일들 */}
      <div className={'flex h-[80%] flex-col gap-3 overflow-y-auto overflow-x-hidden p-2'}>
        {taskList.length === 0 && <TaskPlaceholder />}
        <SortableContext items={taskIdList} strategy={verticalListSortingStrategy}>
          {taskList.map((task) => (
            <Task
              key={task.id}
              task={task}
              enableTaskEditing={enableTaskEditing}
              disableTaskEditing={disableTaskEditing}
              deleteTask={deleteTask}
              updateTask={updateTask}
              completeTask={completeTask}
              restoreTask={restoreTask}
            />
          ))}
        </SortableContext>
      </div>

      {/* 할 일 추가 버튼 */}
      <button
        onClick={() => createNewTask(board.id)}
        className={'primary-button with-icon-button h-16'}
      >
        <PlusIcon /> 할 일 추가
      </button>
    </div>
  );
}
