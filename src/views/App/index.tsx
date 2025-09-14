import * as React from "react";
import { ToDoList } from "../ToDoList";
import { ToDoListDone } from "../ToDoListDone";

export const App: React.FC = () => (
  <div>
    <ToDoList />
    <ToDoListDone />
    <ToDoList mainTitle="ToDo Копия" />
  </div>
);
