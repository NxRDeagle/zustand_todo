import * as React from "react";
import { useToDoStore } from "../../data/stores/useToDoStore";
import styles from "./index.module.scss";

export const ToDoListDone: React.FC = () => {
  const [tasksDone, createTaskDone] = useToDoStore((state) => [
    state.tasksDone,
    state.createTaskDone,
  ]);

  return (
    <article className={styles.article}>
      <h1 className={styles.articleTitle}>Выполненные задачи</h1>
      {!tasksDone.length && (
        <p className={styles.articleText}>Нет выполненных задач.</p>
      )}
      {tasksDone.map((task, index) => (
        <p key={task.id} className={styles.articleTextLeft}>
          {index + 1}. {task.title}
        </p>
      ))}
      <br />
      <button className={styles.articleButton} onClick={createTaskDone}>
        Добавить fake выполненную задачу
      </button>
      <br />
      <br />
    </article>
  );
};
