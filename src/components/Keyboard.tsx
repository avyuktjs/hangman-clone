import styles from "../components/Keyboard.module.css"

const KEY_ROWS = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["z", "x", "c", "v", "b", "n", "m"],
]

type KeyboardProps = {

  disabled?: boolean
  activeLetters: string[]
  inactiveLetters: string[]
  addGuessedLetter: (letter: string) => void
}

export const Keyboard = ({
  activeLetters,
  inactiveLetters,
  addGuessedLetter,
  disabled = false,
}: KeyboardProps) => (
  <div className={styles.keyboard}>
    {KEY_ROWS.map((row, rowIndex) => (
      <div className={styles.row} key={rowIndex}>
        {row.map(key => {


          const isActive = activeLetters.includes(key)
          const isInactive = inactiveLetters.includes(key)

          return (
            <button
              onClick={() => addGuessedLetter(key)}

              className={`${styles.btn} ${isActive ? styles.active : ""} ${isInactive ? styles.inactive : ""}`}

              disabled={isActive || isInactive || disabled}
              key={key}
            >
              {key}
            </button>
          )
        })}
      </div>
    ))}
  </div>
)
