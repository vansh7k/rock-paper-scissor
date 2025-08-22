let playerScore = 0;
let computerScore = 0;
let round = 1;

// Function to generate computer's move
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

// Function to play one round
function playRound(playerChoice) {
  if (round > 5) return; // Prevent extra rounds

  const computerChoice = getComputerChoice();

  document.getElementById("player-choice").textContent = `Player: ${playerChoice}`;
  document.getElementById("computer-choice").textContent = `Computer: ${computerChoice}`;

  let result = "";
  if (playerChoice === computerChoice) {
    result = "It's a Draw!";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    result = "You Win!";
    playerScore++;
  } else {
    result = "You Lose!";
    computerScore++;
  }

  document.getElementById("result").textContent = `Result: ${result}`;
  document.getElementById("player-score").textContent = playerScore;
  document.getElementById("computer-score").textContent = computerScore;

  if (round === 5) {
    endGame();
  } else {
    round++;
    document.getElementById("round").textContent = `Round: ${round} / 5`;
  }
}

// Function to end game
function endGame() {
  let finalMessage = "";
  if (playerScore > computerScore) {
    finalMessage = "🎉 Congratulations! You Won the Game!";
  } else if (playerScore < computerScore) {
    finalMessage = "😢 You Lost the Game!";
  } else {
    finalMessage = "🤝 It's a Tie!";
  }

  document.getElementById("final-result").textContent = finalMessage;
  document.getElementById("play-again").style.display = "inline-block";
}

// Reset game
function resetGame() {
  playerScore = 0;
  computerScore = 0;
  round = 1;

  document.getElementById("player-choice").textContent = "Player: -";
  document.getElementById("computer-choice").textContent = "Computer: -";
  document.getElementById("result").textContent = "Result: -";
  document.getElementById("player-score").textContent = 0;
  document.getElementById("computer-score").textContent = 0;
  document.getElementById("round").textContent = "Round: 1 / 5";
  document.getElementById("final-result").textContent = "";
  document.getElementById("play-again").style.display = "none";
}
