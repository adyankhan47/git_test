function getComputerChoice() {
    let num = Math.random()
    if (num < 1/3) {
        return "rock"
    } else if (num < 2/3) {
        return "paper"
    } else {
        return "scissors"
    }
}

function getHumanChoice() {
    let choice = prompt("Rock, Paper or Scissors?")
    return choice.toLowerCase()
}

let humanScore = 0
let computerScore = 0

function playRound(humanChoice, computerChoice) {
    if(humanChoice == "rock") {
        if(computerChoice == "paper") {
            computerScore += 1
            return "You lose! Paper beats rock"
        } else if (computerChoice == "rock") {
            return "Tie!"
        } else if (computerChoice == "scissors") {
            humanScore += 1
            return "You win! Rock beats scissors"
        }
    }
    if(humanChoice == "paper") {
        if(computerChoice == "scissors") {
            computerScore += 1
            return "You lose! Scissors beats paper"
        } else if (computerChoice == "paper") {
            return "Tie!"
        } else if (computerChoice == "rock") {
            humanScore += 1
            return "You win! Paper beats rock"
        }
    }
    if(humanChoice == "scissors") {
        if(computerChoice == "paper") {
            humanScore += 1
            return "You win! Scissors beats paper"
        } else if (computerChoice == "scissors") {
            return "Tie!"
        } else if (computerChoice == "rock") {
            computerScore += 1
            return "You lose! Rock beats scissors"
        }
    }
}


function playGame() {
    var humanSelection
    var computerSelection
    for(let i = 0; i < 5; i++) {
        humanSelection = getHumanChoice()
        computerSelection = getComputerChoice()
        console.log(playRound(humanSelection, computerSelection))
    }
    if (humanScore > computerScore) {
        return "You win!"
    } else if (computerScore > humanScore) {
        return "You lose!"
    } else {
        return "Tie!"
    }
}

console.log(playGame())