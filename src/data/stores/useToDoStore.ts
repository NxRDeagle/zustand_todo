import create from "zustand";
import { generateId } from "../helpers";
import { IToDoStore } from "./types";

export const useToDoStore = create<IToDoStore>((set, get) => ({
  tasks: [],
  tasksDone: [],

  createTask: (title) => {
    const { tasks } = get();
    const newTask = {
      id: generateId(),
      title,
      createdAt: Date.now(),
    };
    set({
      tasks: [newTask, ...tasks],
    });
  },

  updateTask: (id: string, title: string) => {
    const { tasks } = get();
    set({
      tasks: tasks.map((task) => ({
        ...task,
        title: task.id === id ? title : task.title,
      })),
    });
  },

  removeTask: (id: string) => {
    const { tasks, tasksDone } = get();
    set({
      tasks: tasks.filter((task) => task.id !== id),
      tasksDone: [...tasksDone].concat(tasks.filter((task) => task.id === id)),
    });
  },

  createTaskDone: () => {
    const { tasksDone } = get();
    const newTask = {
      id: generateId(),
      title: "Fake ToDo",
      createdAt: Date.now(),
    };
    set({
      tasksDone: [newTask, ...tasksDone],
    });
  },

  deleteEverything: () => {
    set({}, true);
  },
}));
