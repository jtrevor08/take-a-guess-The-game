let secretNumber = Math.floor(Math.random() * 20) + 1;
let attempts = 0;
let maxAttempts = 5;
let gameOver = false;

function checkGuess() {
  if (gameOver) {
    return;
  }

  let guess = Number(document.getElementById("guess").value);
  let message = document.getElementById("message");
  let attemptDisplay = document.getElementById("attempts");

  if (guess < 1 || guess > 20 || !Number.isInteger(guess)) {
    message.textContent = "Enter a whole number between 1 an 20!";
    return;
  }

  while (attempts >= maxAttempts) {
    message.textContent = "Game Over! start over mehn.";
    gameOver = true;
    return;
  }

  attempts++;

  if (guess === secretNumber) {
    message.textContent = "🥳🎆🍾you got it!!";
  } else if (guess < secretNumber) {
    message.textContent = "thats low, try higher";
  } else {
    message.textContent = "thats high, try lower";
  }

  attemptDisplay.textContent =
    "you made this much attempts: " +
    attempts +
    " max attempts are " +
    maxAttempts;

  if (attempts >= maxAttempts && !gameOver) {
    message.textContent = "Game over the number was " + secretNumber;
    gameOver = true;
  }
}
