const readline = require('node:readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Math.random() * 100 generates 0-99. We add 1 to make it 1-100.
const guessedNum = Math.floor(Math.random() * 100) + 1; 

console.log(`Welcome to the Number Guessing Game!\n`);
console.log(`I'm thinking of a number between 1 and 100.\n`);

let chances = 0;
let attempts = 0; // Keeping track of how many tries it takes

// 1. Initial Question for Difficulty
rl.question(`Please select the difficulty level:
  1. Easy (10 chances)
  2. Medium (5 chances)
  3. Hard (3 chances)\n> `, difficulty => {
    
    // Validate input
    if (difficulty === '1') chances = 10;
    else if (difficulty === '2') chances = 5;
    else if (difficulty === '3') chances = 3;
    else {
        console.log("Invalid choice. Defaulting to Medium (5 chances).");
        chances = 5;
    }

    console.log(`\nGreat! Let's play.`);
    
    // Start the game loop
    playGame();
});

// 2. The Game "Loop" (Using a recursive function instead of a while loop)
function playGame() {
    if (chances === 0) {
        console.log(`\nYou lost! The number was ${guessedNum}.`);
        rl.close(); // Close only when the game is completely over
        return;
    }

    rl.question(`\nChances left: ${chances}\nGuess your Number: `, input => {
        const guess = parseInt(input, 10);
        attempts++;

        // Handle non-number inputs
        if (isNaN(guess)) {
            console.log("Please enter a valid number!");
            playGame(); // Ask again without taking away a chance
            return;
        }

        chances--;

        // Check the guess
        if (guess > guessedNum) {
            console.log(`Incorrect! The number is less than ${guess}.`);
            playGame(); // Call the function again to ask for the next guess
        } else if (guess < guessedNum) {
            console.log(`Incorrect! The number is greater than ${guess}.`);
            playGame(); 
        } else {
            console.log(`\nCongratulations! You guessed the correct number in ${attempts} attempts!`);
            rl.close(); // End the game
        }
    });
}