let secretNumber = Math.floor(Math.random() * 100) + 1;

function checkGuess() {
    let guess = Number(document.getElementById("guessInput").value);
    let result = document.getElementById("result");

    if (!guess) {
        result.innerText = "Please enter a number!";
        return;
    }

    if (guess < secretNumber) {
        result.innerText = "Too low!";
    } else if (guess > secretNumber) {
        result.innerText = "Too high!";
    } else {
        result.innerText = "🎉 Correct! You guessed the number!";
    }
}
