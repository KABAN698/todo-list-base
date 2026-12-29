import { useEffect, useState } from "react"
import "../styles/styleAll.css"
import TodoList from "./TodoList"
import TodoForm from "./TodoForm"
import Button from "./Button"

type Todo = {
  id: number
  task: string
  isDone: boolean
}

function Todo() {
  const [items, setItems] = useState<Todo[]>(() => {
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
    if (filter === "completed") {
      return item.isDone
    } else if (filter === "all") {
      return true
    } else if (filter === "active") {
      return !item.isDone
    }
    return true
  })

  return (
    <div className="container">

      <TodoForm add={add} />

      <Button className="btn-clear" type="button" onClick={clear}>
        Clear all
      </Button>

      <div className="btns-filter">
        <Button
          type="button"
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </Button>

        <Button
          type="button"
          className={filter === "active" ? "active" : ""}
          onClick={() => setFilter("active")}
        >
          Active
        </Button>

        <Button
          type="button"
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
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
