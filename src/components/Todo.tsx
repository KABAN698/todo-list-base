import "../styles/styleAll.css"
import { useEffect, useState, type FormEvent } from "react"

type Todo = {
  id: number
  task: string
  isDone: boolean
}

function Todo() {
  const [info, setInfo] = useState("")
  const [items, setItems] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("myInfo")
    return saved ? JSON.parse(saved) : []
  })
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    localStorage.setItem("myInfo", JSON.stringify(items))
  }, [items])

  const add = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!info.trim()) return
    const todo = { id: Date.now(), task: info.trim(), isDone: false }
    setItems([todo, ...items])
    setInfo("")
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
      <form className="task-form" onSubmit={add}>
        <input
          className="task-input"
          type="text"
          placeholder="New task..."
          value={info}
          onChange={(e) => setInfo(e.target.value)}
        />
        <button className="btn-add" type="submit">
          Add
        </button>
      </form>

      <button className="btn-clear" type="button" onClick={clear}>
        Clear all
      </button>

      <div className="btns-filter">
        <button
          type="button"
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          type="button"
          className={filter === "active" ? "active" : ""}
          onClick={() => setFilter("active")}
        >
          Active
        </button>

        <button
          type="button"
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      <ul className="task-list">
        {filteredItems.map((item) => (
          <li className="task-item" key={item.id}>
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
        ))}
      </ul>
    </div>
  )
}

export default Todo
