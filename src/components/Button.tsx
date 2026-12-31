import styles from "../styles/Button.module.css"

type ButtonProps = {
  children: React.ReactNode
  type?: "button" | "submit" | "reset"
  className?: string
  onClick?: () => void
}

function Button({ children, type = "button", className, onClick }: ButtonProps) {
  return (
    <button
      type={type}
      className={`${styles.button} ${className || ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Button
