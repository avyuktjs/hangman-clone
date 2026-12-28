# Hangman

A web version of classic game Hangman 

## Description

in this game, you get 6 try to guess a word if the letter is not correct the hangman gets a new body part, if the letter you guessed is 
a right letter, if the word to guess contains the letter the body part will not come to retry you can refresh or click or play again button


the words are fetched from the [WordGameDB API](https://www.wordgamedb.com/).

**Live website:** https://hangman.avyukt.cyou/

### Screenshots
<img width="1355" height="801" alt="image" src="https://github.com/user-attachments/assets/9e2f421b-e26b-4fb3-9b87-cd62c88d2711" />



## Getting Started

### Dependencies

- Node.js
- npm
- typescript
- react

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

none
