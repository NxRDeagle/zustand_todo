import * as React from "react";
import { IInputTaskProps } from "./types";
import styles from "./index.module.scss";

export const InputTask: React.FC<IInputTaskProps> = ({
  id,
  title,
  onDo,
  onEdit,
  onRemove,
}) => {
  const [checked, setChecked] = React.useState(false);
  const [isEditMode, setIsEditMode] = React.useState(false);
  const [value, setValue] = React.useState(title);
  const editTitleInputRef = React.useRef<HTMLInputElement>(null);

  const handleCheck = React.useCallback<
    React.ChangeEventHandler<HTMLInputElement>
  >(
    (event) => {
      const { target } = event;
      if (!target) {
        return;
      }
      setChecked(target.checked);
      if (target.checked) {
        setTimeout(() => {
          onDo(id);
        }, 300);
      }
    },
    [setChecked, onDo, id]
  );

  const handleEnter = React.useCallback<
    React.KeyboardEventHandler<HTMLInputElement>
  >(
    (event) => {
      if (event.key === "Enter") {
        onEdit(id, value);
        setIsEditMode(false);
      }
    },
    [onEdit, setIsEditMode, id, value]
  );

  const handleChange = React.useCallback<
    React.ChangeEventHandler<HTMLInputElement>
  >(
    (event) => {
      setValue(event.target.value);
    },
    [setValue]
  );

  const handleSaveTask = React.useCallback<
    React.MouseEventHandler<HTMLButtonElement>
  >(() => {
    onEdit(id, value);
    setIsEditMode(false);
  }, [onEdit, setIsEditMode, id, value]);

  const handleEditTask = React.useCallback<
    React.MouseEventHandler<HTMLButtonElement>
  >(() => {
    setIsEditMode(true);
  }, [setIsEditMode]);

  const handlRemoveTask = React.useCallback<
    React.MouseEventHandler<HTMLButtonElement>
  >(() => {
    if (confirm("Вы уверены?")) {
      onRemove(id);
    }
  }, [onRemove, id]);

  React.useEffect(() => {
    if (isEditMode) {
      editTitleInputRef?.current?.focus();
    }
  }, [isEditMode]);

  return (
    <div className={styles.inputTask}>
      <label className={styles.inputTaskLabel}>
        <input
          type="checkbox"
          disabled={isEditMode}
          checked={checked}
          className={styles.inputTaskCheckbox}
          onChange={handleCheck}
        />
        {isEditMode ? (
          <input
            value={value}
            ref={editTitleInputRef}
            onChange={handleChange}
            onKeyDown={handleEnter}
            className={styles.inputTaskEditTitle}
          />
        ) : (
          <h3 className={styles.inputTaskTitle}>{title}</h3>
        )}
      </label>
      {isEditMode ? (
        <button
          aria-label="Сохранить"
          className={styles.inputTaskSave}
          onClick={handleSaveTask}
        />
      ) : (
        <button
          aria-label="Редактировать"
          className={styles.inputTaskEdit}
          onClick={handleEditTask}
        />
      )}
      <button
        aria-label="Удалить"
        className={styles.inputTaskRemove}
        onClick={handlRemoveTask}
      />
    </div>
  );
};
