import { useState, type FormEvent } from "react"

type TodoFormProps = {
  add: (taskText: string) => void
}

function TodoForm(props: TodoFormProps) {
  const [info, setInfo] = useState("")
  const { add } = props

  const addInForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!info.trim()) return
    add(info.trim())
    setInfo("")
  }
 
  return (
    <form className="task-form" onSubmit={addInForm}>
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
  )
}

export default TodoForm