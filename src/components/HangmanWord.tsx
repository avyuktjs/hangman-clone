type HangmanWordProps = {
  guessedLetters: string[]
  reveal?: boolean
  wordToGuess: string
}

export const HangmanWord = ({
  guessedLetters,
  wordToGuess,
  reveal = false,
}: HangmanWordProps) => {

  return <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: ".25em", fontSize: "clamp(2rem, 9vw, 5rem)", fontWeight: "bold", textTransform: "uppercase", fontFamily: "monospace", }}>

    {wordToGuess.split("").map((letter, index) => {
      const isGuessed = guessedLetters.includes(letter)

      return <span style={{ borderBottom: ".1em solid black" }} key={index}>

        <span style={{

          visibility: isGuessed || reveal ? "visible" : "hidden",
          color: reveal && !isGuessed ? "red" : "black",
        }} >

          {letter}
        </span>

      </span>;
    })}

  </div>
}
