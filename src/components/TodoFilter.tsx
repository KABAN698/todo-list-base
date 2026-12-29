import Button from "./Button"

type TodoFilterProps = {
  filter: string
  setFilter: (value: string) => void
}
function TodoFilter(props: TodoFilterProps) {
  const {
    filter,
    setFilter,
  } = props

  return (
    <div className="btns-filter">
      <Button
        className={filter === "all" ? "active" : ""}
        onClick={() => setFilter("all")}
      >
        All
      </Button>

      <Button
        className={filter === "active" ? "active" : ""}
        onClick={() => setFilter("active")}
      >
        Active
      </Button>

      <Button
        className={filter === "completed" ? "active" : ""}
        onClick={() => setFilter("completed")}
      >
        Completed
      </Button>
    </div>
  )
}

export default TodoFilter