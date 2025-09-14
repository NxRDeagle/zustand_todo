import * as React from "react";
import { useToDoStore } from "../../data/stores/useToDoStore";
import { InputPlus } from "../components/InputPlus";
import { InputTask } from "../components/InputTask";
import { IToDoListProps } from "./types";
import styles from "./index.module.scss";

export const ToDoList: React.FC<IToDoListProps> = ({ mainTitle = "ToDo" }) => {
  const [tasks, createTask, updateTask, removeTask] = useToDoStore((state) => [
    state.tasks,
    state.createTask,
    state.updateTask,
    state.removeTask,
  ]);

  const handleAddTask = React.useCallback(
    (title: string) => {
      if (title) {
        createTask(title);
      }
    },
    [createTask]
  );

  return (
    <article className={styles.article}>
      <h1 className={styles.articleTitle}>{mainTitle}</h1>
      <section className={styles.articleSection}>
        <InputPlus onAdd={handleAddTask} />
      </section>
      <section className={styles.articleSection}>
        {!tasks.length && <p className={styles.articleText}>Нет задач.</p>}
        {tasks.map((task) => {
          const { id, title } = task;
          return (
            <InputTask
              key={id}
              id={id}
              title={title}
              onDo={removeTask}
              onEdit={updateTask}
              onRemove={removeTask}
            />
          );
        })}
      </section>
    </article>
  );
};
