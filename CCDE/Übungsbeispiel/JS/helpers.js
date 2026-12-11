// Returns a random integer between 1 and max (inclusive)
function randomNumber(max) {
    return Math.floor(Math.random() * max) + 1;
}

// Compares a guess against the secret number.
// Returns 'correct', 'higher' (guess higher) or 'lower' (guess lower)
function checkGuess(guess, secret) {
    if (guess === secret) return 'correct';
    return guess < secret ? 'higher' : 'lower';
}

module.exports = { randomNumber, checkGuess };
