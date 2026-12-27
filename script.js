function getComputerChoice() {

    const computerChoice = Math.random() * 3;

    if (computerChoice <= 1) {
        return "rock";
    }

    else if (computerChoice <= 2) {
        return "paper";
    }

    else {
        return "scissors";
    }
}

function getHumanChoice() {

    let humanChoice = prompt("Choose one from these options: rock, paper or scissors").toLowerCase();

    if (humanChoice !== "rock" && humanChoice !== "paper" && humanChoice !== "scissors") {
        return humanChoice = prompt("Wrong answer. Only these answers work well: rock, paper or scissors").toLowerCase();
    }

    else {
        return humanChoice;
    }

}

function playGame() {

    let computerScore = 0;
    let humanScore = 0;
    let tie = 0;

    function winnerIs() {
        if (humanScore > computerScore) {
            return "Human"
        }

        else if (humanScore < computerScore) {
            return "Computer"
        } else {
            return "Tie"
        }
    }


    function summaryMessage() {


        console.log("Game Summary:\n", "Human's Score: " + humanScore + " Computer's score: " + computerScore + " Tie: " + tie, "\n", "Game winner: ", winnerIs());

    }

    function playRound(humanChoice, computerChoice) {

        function computerWins(humanChoice, computerChoice) {
            computerScore = computerScore + 1;
            console.log("You lose! ", computerChoice, " beats ", humanChoice);
        }

        function humanWins(humanChoice, computerChoice) {
            humanScore = humanScore + 1;
            console.log("Flawless victory! ", humanChoice, " beats ", computerChoice);
        }

        function itsTie(humanChoice, computerChoice) {
            tie = tie + 1;
            console.log("There are two ", humanChoice, " It's a tie.");
        }

        switch (humanChoice) {
            case "rock":
                if (computerChoice === "scissors") {
                    humanWins(humanChoice, computerChoice);
                }
                else if (computerChoice === "paper") {
                    computerWins(humanChoice, computerChoice);
                }
                else {
                    itsTie(humanChoice, computerChoice);
                }
                break;

            case "paper":
                if (computerChoice === "rock") {
                    humanWins(humanChoice, computerChoice);
                }
                else if (computerChoice === "scissors") {
                    computerWins(humanChoice, computerChoice);
                }
                else {
                    itsTie(humanChoice, computerChoice);
                }
                break;

            case "scissors":
                if (computerChoice === "paper") {
                    humanWins(humanChoice, computerChoice);
                }
                else if (computerChoice === "rock") {
                    computerWins(humanChoice, computerChoice);
                }
                else {
                    itsTie(humanChoice, computerChoice);
                }
        }

    }

    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    summaryMessage();

}

playGame()

