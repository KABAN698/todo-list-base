
type TodoItemProps = {
  item: {
    id: number,
    task: string
    isDone: boolean
  }
  toggleTodo: (id: number) => void
  remove: (id: number) => void
}

function TodoItem(props: TodoItemProps) {

  const {
    item,
    toggleTodo,
    remove,
  } = props

  return (
    <li className="task-item" >
      <label
        className="task-label"
        style={{
          textDecoration: item.isDone ? "line-through" : "none",
          color: item.isDone ? "#737373" : "#e5e5e5",
        }}
      >
        <span>{item.task}</span>
        <input
          className="input-check"
          type="checkbox"
          checked={item.isDone}
          onChange={() => toggleTodo(item.id)}
        />
      </label>
      <button
        type="button"
        className="btn-delete"
        onClick={() => remove(item.id)}
      >
        Delete
      </button>
    </li>
  )
}

export default TodoItem