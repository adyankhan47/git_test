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

var humanSelection

function playGame() { 
    var computerSelection
    computerSelection = getComputerChoice()
    results.textContent = (playRound(humanSelection, computerSelection))
    mainresults.textContent = `${humanScore} : ${computerScore}`
    if(humanScore == 5) {
        mainresults.textContent = `YOU WIN! ${humanScore} : ${computerScore}`
        computerScore = 0
        humanScore = 0
    } else if(computerScore == 5) {
        mainresults.textContent = `You Lose ${humanScore} : ${computerScore}`
        computerScore = 0
        humanScore = 0
    }
}


const body = document.querySelector("body")
const rock = document.createElement("button")
rock.textContent = "Rock"
const paper = document.createElement("button")
paper.textContent = "Paper"
const scissors = document.createElement("button")
scissors.textContent = "Scissors"

rock.addEventListener("click", () => {
    humanSelection = "rock"
    playGame()
})

paper.addEventListener("click", () => {
    humanSelection = "paper"
    playGame()
})

scissors.addEventListener("click", () => {
    humanSelection = "scissors"
    playGame()
})

const results = document.createElement("div")
const mainresults = document.createElement("h2")
body.appendChild(rock)
body.appendChild(paper)
body.appendChild(scissors)
body.appendChild(results)
body.appendChild(mainresults)
