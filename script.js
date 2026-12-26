function getComputerChoice() {
    
    const computerChoice = Math.random() * 3;

    if (computerChoice <= 1) {
        return "rock";
    }

    else if (computerChoice <= 2) {
        return "paper";
    }

    else  {
        return "scissors";
    }
}

console.log(getComputerChoice());

function getHumanChoice() {
    
    let humanChoice = prompt("Choose one from these options: rock, paper or scissors").toLowerCase();

    if (humanChoice !== "rock" && humanChoice !== "paper" && humanChoice !==  "scissors") {
        return "Wrong answer!"
    }
    
    else {
        return humanChoice;
    }
        
}

console.log(getHumanChoice());