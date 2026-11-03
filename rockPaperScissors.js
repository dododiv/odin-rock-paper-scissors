/*
    UI interactions
*/

function setAnnouncement(whoWins, humanChoice, computerChoice){

    let announcement;
    if (whoWins=="human"){
        announcement = `You win! ${humanChoice} beats ${computerChoice}`;
    } else if (whoWins=="computer") {
        announcement = `You lose! ${computerChoice} beats ${humanChoice}`;
    } else if (whoWins=="draw") {
        announcement = `It\'s a draw of ${humanChoice}!`;
    }
    divAnnouncements.innerText = announcement;
}

function resetAnnouncement(){
    divAnnouncements.innerText = "New game!";
}

function setScoreDisplay(){
    spanHumanScore.innerText = `Human: ${humanScore}`;
    spanComputerScore.innerText = `Computer: ${computerScore}`;
}

/*
    Game logic
*/

let humanChoice;
let humanScore = 0;
let computerScore = 0;

function resetGame(){
    humanScore = 0;
    computerScore = 0;
}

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
    } else if (humanChoice=="Rock" && computerChoice=="Scissors") {
        humanScore++;
        whoWins="human";
    } else if (humanChoice=="Scissors" && computerChoice=="Paper") {
        humanScore++;
        whoWins="human";
    } else if (humanChoice=="Paper" && computerChoice=="Rock") {
        humanScore++;
        whoWins="human"
    } else if (humanChoice=="Rock" && computerChoice=="Paper") {
        computerScore++;
        whoWins="computer";
    } else if (humanChoice=="Scissors" && computerChoice=="Rock") {
        computerScore++;
        whoWins="computer";
    } else if (humanChoice=="Paper" && computerChoice=="Scissors") {
        computerScore++;
        whoWins="computer";
    }

    setAnnouncement(whoWins, humanChoice, computerChoice);
    setScoreDisplay();

    if( humanScore==5 || computerScore==5 ){
        if(whoWins=="human"){
            alert("You win!");
        } else if (whoWins=="computer") {
            alert("Computer wins!");
        }
        resetGame();
        resetAnnouncement()
    }
    
}

/*
    DOM interactions
*/

const btnRock = document.querySelector("#rock") ;
const btnPaper = document.querySelector("#paper"); 
const btnScissors = document.querySelector("#scissors"); 

btnRock.addEventListener("click", () => {playRound('Rock',getComputerChoice())});
btnPaper.addEventListener("click", () => {playRound('Paper',getComputerChoice())});
btnScissors.addEventListener("click", () => {playRound('Scissors',getComputerChoice())});

// Announcement

const divAnnouncements = document.querySelector("p");

// Score display
const spanHumanScore = document.querySelector("#human-score");
const spanComputerScore = document.querySelector("#computer-score");

/*
    Initializing game
*/
resetGame();
setScoreDisplay();
resetAnnouncement();