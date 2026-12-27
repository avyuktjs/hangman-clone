# Hangman

A browser-based Hangman game built with React and TypeScript. It's the classic word-guessing game where you try to figure out a hidden word, one letter at a time, before you run out of guesses.

## Description

I built this as my take on the classic Hangman game. Each round gives you a random word, and your job is to guess it by selecting letters from the on-screen keyboard.

Every wrong guess updates the hangman drawing, while correctly guessed letters appear in their positions in the word. Already-guessed letters get disabled, so you can keep track of your attempts as you play.

The words are fetched from the [WordGameDB API](https://www.wordgamedb.com/).

**Live website:** https://hangman.avyukt.cyou/

### Screenshots
<img width="1355" height="801" alt="image" src="https://github.com/user-attachments/assets/9e2f421b-e26b-4fb3-9b87-cd62c88d2711" />



## Getting Started

### Dependencies

- Node.js
- npm
- A modern web browser
- Internet connection (to fetch random words from the API)

### Installing

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd hangman
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

### Executing program

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal to play the game.

To create a production build:

```bash
npm run build
```

## Help

If the game isn't loading a word, check your internet connection since the game fetches words from an external API.

For other issues, make sure Node.js is installed and that you've run `npm install`.

## License

No license has been specified for this project yet.
