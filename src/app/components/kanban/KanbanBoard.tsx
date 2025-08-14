'use client';

import { useEffect, useMemo, useState } from 'react';
import { IBoard, ITask } from '@/types/kanban';
import { nanoid } from 'nanoid'; // 유니크한 아이디를 생성하는 경량 라이브러리(11kb)
import KanbanHeader from './KanbanHeader';
import BoardContainer from './BoardContainer';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  pointerWithin,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove, horizontalListSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import { DND_BOARD_TYPE, DND_TASK_TYPE } from '@/constants/dnd';
import { BOARD_LIST_STORAGE_KEY, TASK_LIST_STORAGE_KEY } from '@/constants/storageKeys';
import { useToggle } from '@/hooks/useToggle';
import { getLocalStorageItem, setLocalStorageItem } from '@/app/utils/storage';
import { useToastAction } from '@/stores/actions/useToastAction';
import Task from './Task';
import Dialog from '../@shared/overlays/Dialog';
import { useDialog } from '@/hooks/useAlert';
import Loader from '../@shared/loadings/Loader';
import BoardPlaceholder from './BoardPlaceholder';

export default function KanbanBoard() {
  const [boardList, setBoardList] = useState<IBoard[]>([]);
  const [draggingBoard, setDraggingBoard] = useState<IBoard | null>(null);
  const boardIdList = useMemo(() => boardList.map((board) => board.id), [boardList]); // 불필요한 재계산 방지

  const [taskList, setTaskList] = useState<ITask[]>([]);
  const incompleteTaskList = useMemo(
    // 전체 할 일 중 완료되지 않은 할 일들
    () => taskList.filter((task) => task.isCompleted === false),
    [taskList],
  );

  const [draggingTask, setDraggingTask] = useState<ITask | null>(null);

  const { isToggled: isStorageLoading, toggle: toggleStorageLoading } = useToggle(true);
  const { addToast } = useToastAction();
  const { dialog, isDialogOpen, cancelDialog, confirmDialog, dialogMessage } = useDialog();

  const sensors = useSensors(
    // 일반 클릭과 드래그를 구분하기 위한 sensor hook
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3, // 드래그 시, 3px 이상 움직여야만 드래그로 인정(버튼 등을 누를 때 드래그로 인식하기 않게 하기 위함)
      },
    }),
  );

  // Board 생성, 삭제, 업데이트 관련 함수
  // 신규 보드 생성
  const createNewBoard = () => {
    const newBoardId = nanoid();
    const newBoard: IBoard = {
      id: newBoardId,
      title: `새로운 보드에요!`,
    };

    setBoardList((prevBoardList) => {
      const newBoardList = [newBoard, ...prevBoardList];
      setLocalStorageItem(BOARD_LIST_STORAGE_KEY, newBoardList);
      return newBoardList;
    });
  };

  const handleCreateNewBoard = () => {
    createNewBoard();
    addToast({ type: 'success', message: '새로운 보드가 생겼어요!' });
  };

  // 보드 업데이트
  const updateBoard = (id: string, value: string) => {
    setBoardList((prevBoardList) => {
      const updatedBoardList = prevBoardList.map((board) => {
        if (board.id !== id) return board;
        return { ...board, title: value };
      });
      setLocalStorageItem(BOARD_LIST_STORAGE_KEY, updatedBoardList);

      return updatedBoardList;
    });
  };

  // 보드 삭제
  const deleteBoard = (id: string) => {
    const filteredBoardList = boardList.filter((board) => board.id !== id);
    const filteredTaskList = taskList.filter((task) => task.boardId !== id);

    setBoardList(filteredBoardList);
    setLocalStorageItem(BOARD_LIST_STORAGE_KEY, filteredBoardList);

    setTaskList(filteredTaskList);
    setLocalStorageItem(TASK_LIST_STORAGE_KEY, filteredTaskList);
  };

  const handleDeleteBoard = async (id: string) => {
    const isDeleteBoard = await dialog('보드를 삭제할까요?');

    if (isDeleteBoard) {
      deleteBoard(id);
      addToast({ type: 'success', message: '보드가 삭제되었어요!' });
    }
  };

  // Task 생성 수정 삭제 관련 함수
  // 신규 할 일 생성
  const createNewTask = (id: string) => {
    const newTask: ITask = {
      id: nanoid(),
      boardId: id,
      content: '이번엔 어떤 일을 해볼까요?',
      isCompleted: false,
    };

    setTaskList((prevTaskList) => {
      const newTaskList = [...prevTaskList, newTask];
      setLocalStorageItem(TASK_LIST_STORAGE_KEY, newTaskList);
      return newTaskList;
    });
  };

  const handleCreateNewTask = (id: string) => {
    createNewTask(id);
    addToast({ type: 'success', message: '새로운 할 일이 생겼어요!' });
  };

  // 할 일 삭제
  const deleteTask = (id: string) => {
    setTaskList((prevTaskList) => {
      const filteredTaskList = prevTaskList.filter((task) => task.id !== id);
      setLocalStorageItem(TASK_LIST_STORAGE_KEY, filteredTaskList);
      return filteredTaskList;
    });
  };

  const handleDeleteTask = async (id: string) => {
    const isDeleteTask = await dialog('할 일을 삭제할까요?');

    if (isDeleteTask) {
      deleteTask(id);
      addToast({ type: 'success', message: '할 일이 삭제되었어요!' });
    }
  };

  // 할 일 업데이트
  const updateTask = (id: string, value: string) => {
    setTaskList((prevTaskList) => {
      const updatedTaskList = prevTaskList.map((task) => {
        if (task.id !== id) return task;
        return { ...task, content: value };
      });
      setLocalStorageItem(TASK_LIST_STORAGE_KEY, updatedTaskList);

      return updatedTaskList;
    });
  };

  // 할 일 완료
  const completeTask = (id: string) => {
    setTaskList((prevTaskList) => {
      const updatedTaskList = prevTaskList.map((task) => {
        if (task.id !== id) return task;
        return { ...task, isCompleted: true };
      });
      setLocalStorageItem(TASK_LIST_STORAGE_KEY, updatedTaskList);

      return updatedTaskList;
    });
  };

  // 할 일 복구
  const restoreTask = (id: string) => {
    setTaskList((prevTaskList) => {
      const updatedTaskList = prevTaskList.map((task) => {
        if (task.id !== id) return task;
        return { ...task, isCompleted: false };
      });
      setLocalStorageItem(TASK_LIST_STORAGE_KEY, updatedTaskList);

      return updatedTaskList;
    });
  };

  // DnD 관련 함수
  // 드래그 시작 시 호출 함수
  const handleDragStart = (event: DragStartEvent) => {
    if (event.active.data.current?.type === DND_BOARD_TYPE) {
      setDraggingBoard(event.active.data.current[DND_BOARD_TYPE]);
      return;
    }

    if (event.active.data.current?.type === DND_TASK_TYPE) {
      setDraggingTask(event.active.data.current[DND_TASK_TYPE]);
      return;
    }
  };

  // 드래그 중 다른 요소를 지나갈 때 호출되는 함수
  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;

    // 마지막으로 겹쳐지난 요소가 없다면 그대로 반환
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // 둘의 아이디가 같다는 것은 변함이 없다는 것이므로 그대로 반환
    if (activeId === overId) return;

    const isTaskDragging = active.data.current?.type === DND_TASK_TYPE;
    const isOverTask = over.data.current?.type === DND_TASK_TYPE;

    // 할 일을 드래그할 떄가 아니면 아래 작업을 할 필요가 없음
    if (!isTaskDragging) return;

    // 1. 드래그한 할 일이 다른 할 일 위를 지나가는 경우
    if (isTaskDragging && isOverTask) {
      // 원래 요소와 마지막으로 겹쳐지난 요소의 위치를 교체
      setTaskList((prevTaskList) => {
        const draggingTaskIndex = prevTaskList.findIndex((task) => task.id === activeId);
        const overTaskIndex = prevTaskList.findIndex((task) => task.id === overId);
        const newTaskList = [...prevTaskList]; // 이전 상태를 얕은 복사 <= 상태 불변성을 지키기 위함

        // 드래그한 할 일과 겹쳐진 할 일의 보드 id가 다른 경우 <= 다른 보드로 이동한 경우
        if (prevTaskList[draggingTaskIndex].boardId !== prevTaskList[overTaskIndex].boardId) {
          newTaskList[draggingTaskIndex].boardId = newTaskList[overTaskIndex].boardId;
        }

        // arrayMove는 새 배열을 생성함
        const movedTaskList = arrayMove(newTaskList, draggingTaskIndex, overTaskIndex);
        setLocalStorageItem(TASK_LIST_STORAGE_KEY, movedTaskList);

        return movedTaskList;
      });
    }

    // 2. 드래그한 할 일이 다른 보드로 넘어가는 경우
    const isOverBoard = over.data.current?.type === DND_BOARD_TYPE;

    // 할 일을 드래그하여 다른 보드로 넘어가고 있을 경우
    if (isOverBoard && isTaskDragging) {
      setTaskList((prevTaskList) => {
        const draggingTaskIndex = prevTaskList.findIndex((task) => task.id === activeId);
        // 리액트에서 이전 상태의 참조값이 바뀌지 않으면 리렌더링 트리거가 되지 않으므로 얕은 복사 시행
        const newTaskList = [...prevTaskList];

        newTaskList[draggingTaskIndex].boardId = overId.toString();
        setLocalStorageItem(TASK_LIST_STORAGE_KEY, newTaskList);

        return newTaskList;
      });
    }
  };

  // 드래그 종료 시 호출 함수
  const handleDragEnd = (event: DragEndEvent) => {
    // 드래그가 끝날 때, 드래그 중인 보드와 할 일 상태 초기화
    setDraggingBoard(null);
    setDraggingTask(null);

    const { active, over } = event;

    if (!over) {
      // 마지막으로 겹쳐지난 요소가 없다면 그대로 반환
      return;
    }

    const draggingBoardId = active.id;
    const overBoardId = over.id;

    if (draggingBoardId === overBoardId) {
      // 둘의 아이디가 같다는 것은 변함이 없다는 것이므로 그대로 반환
      return;
    }

    // 원래 요소와 마지막으로 겹쳐지난 요소의 위치를 교체
    setBoardList((prevBoardList) => {
      const draggingBoardIndex = prevBoardList.findIndex((board) => board.id === draggingBoardId);
      const overBoardIndex = prevBoardList.findIndex((board) => board.id === overBoardId);

      const movedBoardList = arrayMove(prevBoardList, draggingBoardIndex, overBoardIndex);
      setLocalStorageItem(BOARD_LIST_STORAGE_KEY, movedBoardList);

      return movedBoardList;
    });
  };

  useEffect(() => {
    // 초기 렌더링 시, 로컬스토리지에 저장된 데이터가 있다면 해당 데이터로 초기화
    const boardListStorage = getLocalStorageItem(BOARD_LIST_STORAGE_KEY);
    if (boardListStorage) {
      setBoardList(JSON.parse(boardListStorage));
    }

    const taskListStorage = getLocalStorageItem(TASK_LIST_STORAGE_KEY);
    if (taskListStorage) {
      setTaskList(JSON.parse(taskListStorage));
    }

    toggleStorageLoading(); // 로딩 제거
  }, []);

  return (
    <>
      <div className={'flex h-dvh max-h-dvh flex-col'}>
        {/* TODO Kanban Board 타이틀 및 보드 추가 버튼 */}
        <KanbanHeader
          title={'To-Do Board'}
          caption={`총 ${boardList.length}개의 보드와 ${incompleteTaskList.length}개의 할 일이 있어요!`}
          buttonText={'새로운 보드 추가'}
          createNewBoard={handleCreateNewBoard}
        />

        {/* 칸반 보드 리스트 */}
        <div className={'flex w-full flex-1 gap-5 overflow-x-auto overflow-y-hidden p-10'}>
          {/* 스토리지에 저장된 보드를 가져오는 중에 표출할 로딩 컴포넌트 */}
          {isStorageLoading && <Loader loadingText={'보드 꺼내는 중...'} />}
          {/* 생성된 보드가 없을 경우의 플레이스홀더 */}
          {!isStorageLoading && boardList.length === 0 && (
            <BoardPlaceholder createNewBoard={handleCreateNewBoard} />
          )}
          <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            collisionDetection={pointerWithin}
          >
            <SortableContext items={boardIdList} strategy={horizontalListSortingStrategy}>
              {!isStorageLoading &&
                boardList.map((board) => (
                  <BoardContainer
                    key={board.id}
                    board={board}
                    taskList={taskList.filter((task) => task.boardId === board.id)}
                    deleteBoard={handleDeleteBoard}
                    updateBoard={updateBoard}
                    createNewTask={handleCreateNewTask}
                    deleteTask={handleDeleteTask}
                    updateTask={updateTask}
                    completeTask={completeTask}
                    restoreTask={restoreTask}
                  />
                ))}

              {/* 드래그 시, 마우스로 잡고 있게 될 UI(원본 X, 기능 함수 필요 없음) */}
              <DragOverlay>
                {draggingBoard && (
                  <BoardContainer
                    board={draggingBoard}
                    taskList={taskList.filter((task) => task.boardId === draggingBoard.id)}
                    deleteBoard={() => null}
                    updateBoard={() => null}
                    createNewTask={() => null}
                    deleteTask={() => null}
                    updateTask={() => null}
                    completeTask={() => null}
                    restoreTask={() => null}
                  />
                )}
                {draggingTask && (
                  <Task
                    task={draggingTask}
                    enableTaskEditing={() => null}
                    disableTaskEditing={() => null}
                    deleteTask={() => null}
                    updateTask={() => null}
                    completeTask={() => null}
                    restoreTask={() => null}
                  />
                )}
              </DragOverlay>
            </SortableContext>
          </DndContext>
        </div>
      </div>

      {/* Dialog */}
      <Dialog isDialogOpen={isDialogOpen} message={dialogMessage} onOuterClick={cancelDialog}>
        <div className={'flex gap-4'}>
          <button onClick={confirmDialog} className={'primary-button w-[80px]'}>
            삭제
          </button>
          <button onClick={cancelDialog} className={'primary-button w-[80px]'}>
            취소
          </button>
        </div>
      </Dialog>
    </>
  );
}
