const WORD_API = "https://www.wordgamedb.com/api/v1/words/random"

export const getRandomWord = async () => {
  const res = await fetch(WORD_API)

  if (!res.ok) throw new Error("Failed to fetch a word")

  const { word } = await res.json()
  return word.toLowerCase()
}



