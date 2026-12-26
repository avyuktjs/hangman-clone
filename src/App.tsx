import { useCallback, useEffect, useState } from "react"
import { getRandomWord } from "./api/randomWord"
import { HangmanDrawing } from "./components/HangmanDrawing"
import { Keyboard } from "./components/Keyboard"
import { HangmanWord } from "./components/HangmanWord"


const App = () => {
  const [wordToGuess, setWordToGuess] = useState("")
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [round, setRound] = useState(0)

  useEffect(() => {
    let cancelled = false

    getRandomWord()
      .then(word => {
        if (!cancelled) setWordToGuess(word)
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [round])

  const incorrectLetters = guessedLetters.filter(
    letter => !wordToGuess.includes(letter)
  )


  const isLoser = incorrectLetters.length >= 6
  const isWinner = wordToGuess
    .split("")
    .every(letter => guessedLetters.includes(letter))

  const addGuessedLetter = useCallback(
    (letter: string) => {
      if (
        !wordToGuess ||
        guessedLetters.includes(letter) ||
        isLoser ||
        isWinner
      ) {
        return
      }

      setGuessedLetters(currentLetters => [...currentLetters, letter])
    },

    [guessedLetters, isLoser, isWinner, wordToGuess]
  )



  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()

      if (!/^[a-z]$/.test(key)) {
        return
      }

      e.preventDefault()
      addGuessedLetter(key)
    }

    document.addEventListener("keypress", handler)

    return () => {
      document.removeEventListener("keypress", handler)
    }

  }, [addGuessedLetter])


  const startNewGame = () => {
    setLoading(true)
    setError(false)
    setWordToGuess("")
    setGuessedLetters([])
    setRound(current => current + 1)
  }

  return (
    <div style={{
      maxWidth: "800px",
      display: "flex",
      flexDirection: "column",
      gap: "2rem",
      margin: "0 auto",
      alignItems: "center"
    }} >

      <div style={{ fontSize: "2rem", textAlign: "center" }} >
        {loading && "Loading word..."}
        {error && (
          <>
            Couldn't load a word{" "}
            <button onClick={startNewGame}>Try again</button>
          </>
        )}
        {!loading && !error && (
          <>
            {isLoser && "Nice try — you lose! "}
            {isWinner && "Winner! "}
            {(isLoser || isWinner) && (
              <button onClick={startNewGame}>Play again</button>
            )}
          </>
        )}
      </div>


      <HangmanDrawing numberOfGuesses={incorrectLetters.length} />

      <HangmanWord
        reveal={isLoser}
        guessedLetters={guessedLetters}
        wordToGuess={wordToGuess}
      />

      <div style={{ alignSelf: "stretch" }} >
        <Keyboard
          disabled={loading || error || isWinner || isLoser}
          activeLetters={guessedLetters.filter(letter => wordToGuess.includes(letter))}
          inactiveLetters={incorrectLetters}
          addGuessedLetter={addGuessedLetter}
        />
      </div>
    </div>
  )
}

export default App
