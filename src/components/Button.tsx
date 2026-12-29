import styles from "../styles/Button.module.css"

type ButtonProps = {
  children: React.ReactNode
  type?: "button" | "submit"
  className?: string
  onClick?: () => void
}

function Button(props: ButtonProps) {
  const {
    children,
    type = "button",
    className = "",
    onClick
  } = props

  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn ${className}`}
    >
      {children}
    </button>
  )
}

export default Button