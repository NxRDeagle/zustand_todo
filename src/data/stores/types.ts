export interface ITask {
  id: string;
  title: string;
  createdAt: number;
}

export interface IToDoStore {
  tasks: ITask[];
  tasksDone: ITask[];
  createTask: (title: string) => void;
  updateTask: (id: string, title: string) => void;
  removeTask: (id: string) => void;
  createTaskDone: VoidFunction;
  deleteEverything: VoidFunction;
}
