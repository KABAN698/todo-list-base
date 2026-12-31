import { useState } from "react"
import styles from "../styles/TodoForm.module.css"
import Button from "./Button"

type TodoFormProps = {
  add: (taskText: string) => void
}

function TodoForm({ add }: TodoFormProps) {
  const [text, setText] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    add(text.trim())
    setText("")
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
      />
      <Button type="submit" className={styles.addBtn}>
        Add
      </Button>
    </form>
  )
}

export default TodoForm
