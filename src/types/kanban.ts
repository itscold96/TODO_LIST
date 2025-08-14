export interface IBoard {
  id: string;
  title: string;
}

export interface ITask {
  id: string;
  boardId: string;
  content: string;
  isCompleted: boolean;
}
