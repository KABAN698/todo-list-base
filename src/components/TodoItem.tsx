import styles from "../styles/TodoItem.module.css"
import Button from "./Button"

type TodoItemProps = {
  id: number
  task: string
  isDone: boolean
  toggleTodo: (id: number) => void
  remove: (id: number) => void
}

function TodoItem({ id, task, isDone, toggleTodo, remove }: TodoItemProps) {
  return (
    <li className={styles.item}>
      <label className={styles.label}>
        <input
          className={styles.checkbox}
          type="checkbox"
          checked={isDone}
          onChange={() => toggleTodo(id)}
        />
        <span className={isDone ? styles.completed : ""}>{task}</span>
      </label>

      <Button className={styles.deleteBtn} onClick={() => remove(id)}>
        ✕
      </Button>
    </li>
  )
}

export default TodoItem
