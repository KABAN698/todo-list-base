import { useEffect, useState } from "react"
import styles from "../styles/Todo.module.css"
import TodoList from "./TodoList"
import TodoForm from "./TodoForm"
import Button from "./Button"
import TodoFilter from "./TodoFilter"

type TodoType = {
  id: number
  task: string
  isDone: boolean
}

function Todo() {
  const [items, setItems] = useState<TodoType[]>(() => {
    const saved = localStorage.getItem("myInfo")
    return saved ? JSON.parse(saved) : []
  })
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    localStorage.setItem("myInfo", JSON.stringify(items))
  }, [items])

  const add = (taskText: string) => {
    const todo = { id: Date.now(), task: taskText, isDone: false }
    setItems([todo, ...items])
  }

  const remove = (removeId: number) => {
    setItems(items.filter((item) => item.id !== removeId))
  }

  const clear = () => {
    setItems([])
    localStorage.removeItem("myInfo")
  }

  const toggleTodo = (toggleId: number) => {
    setItems(
      items.map((item) =>
        item.id === toggleId ? { ...item, isDone: !item.isDone } : item
      )
    )
  }

  const filteredItems = items.filter((item) => {
    if (filter === "completed") return item.isDone
    if (filter === "active") return !item.isDone
    return true
  })

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>To-Do List</h1>

      <TodoForm add={add} />

      <div className={styles.controls}>
        <TodoFilter filter={filter} setFilter={setFilter} />
        <Button className={styles.clearBtn} onClick={clear}>
          Clear all
        </Button>
      </div>

      <TodoList
        filteredItems={filteredItems}
        toggleTodo={toggleTodo}
        remove={remove}
      />
    </div>
  )
}

export default Todo
