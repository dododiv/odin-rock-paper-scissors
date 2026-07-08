function getComputerChoice() {

    const rand = 3*Math.random();
    let computerChoice;
    if (rand<=1){
        computerChoice = "Rock";
    } else if (rand>=2){
        computerChoice = "Paper";
    } else {
        computerChoice = "Scissors";
    }
    return computerChoice;
    
}


function getHumanChoice() {

    let humanChoice = prompt('Rock, Paper or Scissors?');
    /* Make case-insensitive
    Convert first letter to upper case,
    other letters to lower case */
    humanChoice = humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1).toLowerCase();
    return humanChoice;

}

function playGame() {
        
    function playRound(humanChoice, computerChoice){

        /* 
            Nine cases:
            Rock -> Scissors
            Scissors -> Paper
            Paper -> Rock

            Scissors <- Rock
            Rock <- Paper
            Paper <- Scissors

            Rock <-> Rock
            Scissors <-> Paper
            Paper <-> Rock
        */

        let whoWins;

        if (humanChoice==computerChoice) {
            whoWins="draw";
        } else if (humanChoice=="Rock" & computerChoice=="Scissors") {
            humanScore++;
            whoWins="human";
        } else if (humanChoice=="Scissors" & computerChoice=="Paper") {
            humanScore++;
            whoWins="human";
        } else if (humanChoice=="Paper" & computerChoice=="Rock") {
            humanScore++;
            whoWins="human"
        } else if (humanChoice=="Rock" & computerChoice=="Paper") {
            computerScore++;
            whoWins="computer";
        } else if (humanChoice=="Scissors" & computerChoice=="Rock") {
            computerScore++;
            whoWins="computer";
        } else if (humanChoice=="Paper" & computerChoice=="Scissors") {
            computerScore++;
            whoWins="computer";
        }

        if (whoWins=="human"){
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        } else if (whoWins=="computer") {
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        } else if (whoWins=="draw") {
            console.log(`It's a draw of ${humanChoice}!`);
        }

    }

    let humanScore = 0;
    let computerScore = 0;

    for (let round=0; round<5; round++){
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        playRound(humanChoice,computerChoice);
        console.log(`Human ${humanScore} - Computer ${computerScore}`);
    }

}

playGame()
