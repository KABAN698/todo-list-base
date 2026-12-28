import TodoItem from "./TodoItem"

type TodoListProps = {
  filteredItems: {
    id: number
    task: string
    isDone: boolean
  }[]
  toggleTodo: (id: number) => void
  remove: (id: number) => void
}

function TodoList(props: TodoListProps) {

  const {
    filteredItems,
    toggleTodo,
    remove,
  } = props

  return (
    <ul className="task-list">
      {filteredItems.map((item) => (
        <TodoItem
          key={item.id}
          item={item}
          toggleTodo={toggleTodo}
          remove={remove}
        />
      ))}
    </ul>
  )
}

export default TodoList