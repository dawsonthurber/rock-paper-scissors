"use strict";
const Rock = "Rock";
const Paper = "Paper";
const Scissors = "Scissors";

playGame();

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  let roundCounter = 1;
  while (roundCounter <= 5) {
    let computerChoice = getComputerChoice();
    console.log(`Computer chooses: ${computerChoice}`);

    let humanChoice = getHumanChoice();
    console.log(`Human chooses: ${humanChoice}`);

    playRound(humanChoice, computerChoice);
    console.log(`Score:\n\tHuman: ${humanScore}\n\tComputer: ${computerScore}`);
    roundCounter++;
  }

  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      console.log(`It's a tie! Both competitors selected ${humanChoice}.`);
      return;
    }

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
      humanScore += 1;
      console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
    } else {
      computerScore += 1;
      console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
    }
  }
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

function getHumanChoice() {
  const humanChoice = prompt(
    `Please choose "${Rock}", "${Paper}" or "${Scissors}".`
  );
  let cleanedHumanChoice = humanChoice.toLowerCase().trim();

  switch (cleanedHumanChoice) {
    case "rock":
      return Rock;
    case "paper":
      return Paper;
    default:
      return Scissors;
  }
}
