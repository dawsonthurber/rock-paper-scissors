"use strict";
const Rock = "Rock";
const Paper = "Paper";
const Scissors = "Scissors";

const buttonContainer = document.querySelector(".buttonContainer");
const resultsContainer = document.querySelector(".resultsContainer");
const scoreContainer = document.querySelector(".scoreContainer");
let computerScore;
let humanScore;

initializeGame();

buttonContainer.addEventListener("click", (e) => {
  const computerChoice = getComputerChoice();
  switch (e.target.id) {
    case "rock":
      playRound(Rock, computerChoice);
      break;
    case "paper":
      playRound(Paper, computerChoice);
      break;
    case "scissors":
      playRound(Scissors, computerChoice);
      break;
    case "reset":
      resetGame();
      break;
  }
});

function initializeGame() {
  addButtons("rock", "paper", "scissors");

  computerScore = 0;
  humanScore = 0;

  const score = document.createElement("p");
  score.style.fontWeight = "bold";
  scoreContainer.appendChild(score);
}

function resetGame() {
  clearButtonContainer();
  clearResultsContainer();
  clearScoreContainer();
  initializeGame();
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    logResult(`It's a tie! Both competitors selected ${humanChoice}.`);
  } else {
    let humanWins = false;
    switch (humanChoice) {
      case Rock:
        if (computerChoice === Scissors) {
          humanWins = true;
        }
        break;
      case Paper:
        if (computerChoice === Rock) {
          humanWins = true;
        }
        break;
      default: // Scissors
        if (computerChoice === Paper) {
          humanWins = true;
        }
        break;
    }

    if (humanWins) {
      logResult(
        `It's a Win!\nYou: ${humanChoice}\nComputer: ${computerChoice}`
      );
      humanScore += 1;
    } else {
      logResult(
        `It's a Loss!\nYou: ${humanChoice}\nComputer: ${computerChoice}`
      );
      computerScore += 1;
    }
  }

  logScore();
}

function getComputerChoice() {
  const generatedValue = Math.floor(Math.random() * 3);

  switch (generatedValue) {
    case 0:
      return Rock;
    case 1:
      return Paper;
    default:
      return Scissors;
  }
}

function logResult(resultText) {
  const result = document.createElement("p");
  result.innerText = resultText;
  resultsContainer.appendChild(result);
}

function logScore() {
  const score = scoreContainer.querySelector("p");
  if (humanScore === 5 || computerScore === 5) {
    setGameOver(score);
  } else {
    score.innerText = `Score! You: ${humanScore} Computer: ${computerScore}`;
  }
}

function setGameOver(score) {
  clearButtonContainer();
  addButtons("reset");
  let gameResult = humanScore > computerScore ? "You win!" : "You lose!";
  score.innerText = `Game over, ${gameResult}\nYou: ${humanScore}\nComputer: ${computerScore}`;
}

function addButtons() {
  if (arguments.length === 0) {
    return;
  }

  const buttons = Array.of(...arguments);
  buttons.map((button) => {
    buttonContainer.appendChild(createButton(button));
  });
}

function createButton(id) {
  const button = document.createElement("button");
  button.id = id;
  button.innerText = `${id.slice(0, 1).toUpperCase()}${id.slice(1)}`;

  return button;
}

function clearButtonContainer() {
  buttonContainer.querySelectorAll("button").forEach((child) => child.remove());
}

function clearResultsContainer() {
  resultsContainer.querySelectorAll("p").forEach((child) => child.remove());
}

function clearScoreContainer() {
  scoreContainer.querySelectorAll("p").forEach((child) => child.remove());
}
