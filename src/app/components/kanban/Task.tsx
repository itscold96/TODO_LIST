import { ITask } from '@/types/kanban';
import TrashIcon from '../icons/TrashIcon';
import { useToggle } from '@/hooks/useToggle';
import { ChangeEvent, KeyboardEvent } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { DND_TASK_TYPE } from '@/constants/dnd';
import { CSS } from '@dnd-kit/utilities';
import TextareaAutosize from 'react-textarea-autosize';
import clsx from 'clsx';
import CheckIcon from '../icons/CheckIcon';
import RestoreIcon from '../icons/RestoreIcon';

interface TaskProps {
  task: ITask;
  enableTaskEditing: () => void;
  disableTaskEditing: () => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, value: string) => void;
  completeTask: (id: string) => void;
  restoreTask: (id: string) => void;
}

export default function Task({
  task,
  enableTaskEditing,
  disableTaskEditing,
  deleteTask,
  updateTask,
  completeTask,
  restoreTask,
}: TaskProps) {
  const { isToggled: isSelected, enable: enableSelection, disable: disableSelection } = useToggle();
  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: { type: DND_TASK_TYPE, [DND_TASK_TYPE]: task },
    disabled: isSelected, // 선택(클릭 후부터 블러 전까지)된 상태에서 드래그 되지 않도록 처리
  });
  const {
    isToggled: isMouseOver,
    enable: enableIsMouseOver,
    disable: disableIsMouseOver,
  } = useToggle();

  const dndStyle = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  const handleTextareaFocus = () => {
    enableSelection(); // 이 컴포넌트가 선택되어있는 지 확인(활성화)
    enableTaskEditing(); // 여러 할 일들 중에서 편집되고 있는 할 일이 있는 지 확인(활성화)
  };

  const handleTextareaBlur = () => {
    console.log('blur');
    disableSelection(); // 이 컴포넌트가 선택되어있는 지 확인(비활성화)
    disableTaskEditing(); // 여러 할 일들 중에서 편집되고 있는 할 일이 있는 지 확인(비활성화)
  };

  const handleTextareaValueChange = (event: ChangeEvent) => {
    const textarea = event.target as HTMLInputElement;
    updateTask(task.id, textarea.value);
  };

  const handleTextareaKeyDown = (event: KeyboardEvent) => {
    const textarea = event.target as HTMLTextAreaElement;

    // shift 키 없이 엔터만 누를 경우에 입력이 종료
    // shift 키를 함께 누를 경우에는 줄바꿈됨
    // 한글 중복 입력 이슈를 해결하기 위해, 자모 조합중인 문자는 반영하지 않도록 함
    if (!event.nativeEvent.isComposing && event.key === 'Enter' && !event.shiftKey) {
      textarea.blur();
      disableTaskEditing();
    }
  };

  const handleCompleteTask = (id: string) => {
    if (task.isCompleted) {
      restoreTask(id);
    } else {
      completeTask(id);
    }
  };

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={dndStyle}
      onMouseEnter={enableIsMouseOver}
      onMouseLeave={disableIsMouseOver}
      className={clsx(
        'relative flex cursor-grab items-center rounded-md bg-white px-2 py-2 text-semiBold-16 transition-shadow duration-500 hover:ring-[2px] hover:ring-violet-400',
        {
          'border-2 border-dashed border-violet-400 opacity-30': isDragging,
          'ring-[2px] ring-violet-400': isSelected && !isDragging,
        },
      )}
    >
      <TextareaAutosize
        value={task.content}
        onChange={handleTextareaValueChange}
        onKeyDown={handleTextareaKeyDown}
        onClick={handleTextareaFocus}
        onBlur={handleTextareaBlur}
        minRows={1}
        maxRows={8}
        className={clsx('w-full resize-none rounded-md p-2 text-semiBold-16 outline-none', {
          'cursor-pointer': !isSelected,
          'text-black text-opacity-50 line-through': task.isCompleted,
        })}
        placeholder={'할 일을 입력해주세요!'}
      />

      {isMouseOver && ( // 삭제, 완료 버튼은 할 일에 호버링 되었을 때만 표출
        <div className={'absolute right-2 top-1/2 flex -translate-y-1/2'}>
          <button onClick={() => handleCompleteTask(task.id)} className={'micro-button'}>
            {task.isCompleted ? <RestoreIcon /> : <CheckIcon />}
          </button>
          <button onClick={() => deleteTask(task.id)} className={'micro-button'}>
            <TrashIcon />
          </button>
        </div>
      )}
    </div>
  );
}
