import TodoItem from "./TodoItem"

type TodoType = {
  id: number
  task: string
  isDone: boolean
}

type TodoListProps = {
  filteredItems: TodoType[]
  toggleTodo: (id: number) => void
  remove: (id: number) => void
}

function TodoList({ filteredItems, toggleTodo, remove }: TodoListProps) {
  return (
    <ul>
      {filteredItems.map((item) => (
        <TodoItem
          key={item.id}
          id={item.id}
          task={item.task}
          isDone={item.isDone}
          toggleTodo={toggleTodo}
          remove={remove}
        />
      ))}
    </ul>
  )
}

export default TodoList
