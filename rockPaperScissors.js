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
    console.log('hre');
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

function setAnnouncement(whoWins){
    divAnnouncements.innerText = "";
}

function setScoreDisplay(){

}

let humanChoice;
let humanScore = 0;
let computerScore = 0;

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

    setAnnouncement(whoWins);
    setScoreDisplay();

}

// Button event handling

const btnRock = document.querySelector("#rock") ;
const btnPaper = document.querySelector("#paper"); 
const btnScissors = document.querySelector("#scissors"); 

btnRock.addEventListener("click", () => {playRound('Rock',getComputerChoice())});
btnPaper.addEventListener("click", () => {playRound('Paper',getComputerChoice())});
btnScissors.addEventListener("click", () => {playRound('Scissors',getComputerChoice())});

// Announcement

const divAnnouncements = document.querySelector("#announcements");
