import * as React from "react";
import styles from "./index.module.scss";
import { IInputPlusProps } from "./types";

export const InputPlus: React.FC<IInputPlusProps> = ({ onAdd }) => {
  const [inputValue, setInputValue] = React.useState("");

  const handleAddTask = React.useCallback(() => {
    onAdd(inputValue);
    setInputValue("");
  }, [inputValue]);

  const handleKeyDown = React.useCallback<
    React.KeyboardEventHandler<HTMLInputElement>
  >(
    (event) => {
      if (event.key === "Enter") {
        handleAddTask();
      }
    },
    [handleAddTask]
  );

  const handleInputChange = React.useCallback<
    React.ChangeEventHandler<HTMLInputElement>
  >(
    (event) => {
      setInputValue(event.target.value);
    },
    [setInputValue]
  );

  return (
    <div className={styles.inputPlus}>
      <input
        type="text"
        className={styles.inputPlusValue}
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Наименование задачи..."
      />
      <button
        onClick={handleAddTask}
        aria-label="Добавить"
        className={styles.inputPlusButton}
      />
    </div>
  );
};
