# Hangman

A clone of the classic Hangman word-guessing game, built with React and TypeScript.

## What is Hangman?

Hangman is a word-guessing game where you have to guess a hidden word one letter at a time.

This game fetches a random word using the WordGameDB API (`src/api/randomWord.ts`). You get an on-screen keyboard to make your guesses, along with a hangman drawing that updates as you play.

- Correctly guessed letters turn blue.
- Incorrectly guessed letters become disabled so you can't guess them again.
- Your guessed letters are displayed as you play.

## How to Play

[Play Hangman](https://hangman.avyukt.cyou/)

1. Open the game.
2. Guess letters using the on-screen keyboard.
3. Try to figure out the hidden word!
