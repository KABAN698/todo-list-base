import styles from "../styles/TodoFilter.module.css"
import Button from "./Button"

type TodoFilterProps = {
  filter: string
  setFilter: (value: string) => void
}

function TodoFilter({ filter, setFilter }: TodoFilterProps) {
  return (
    <div className={styles.btnsFilter}>
      <Button
        className={filter === "all" ? styles.active : ""}
        onClick={() => setFilter("all")}
      >
        All
      </Button>

      <Button
        className={filter === "active" ? styles.active : ""}
        onClick={() => setFilter("active")}
      >
        Active
      </Button>

      <Button
        className={filter === "completed" ? styles.active : ""}
        onClick={() => setFilter("completed")}
      >
        Completed
      </Button>
    </div>
  )
}

export default TodoFilter
