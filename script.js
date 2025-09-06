let userScore = 0;
let compScore = 0;

const choices  = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const resetContainer= document.querySelector(".reset-container");

const genCompChoice= ()=>{
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
}

const drawGame = ()=>{
    console.log("Game was draw");
    msg.innerText = "That was a draw";
    msg.style.backgroundColor = "purple";
}

const showWinner = (userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        console.log("You won!");
        msg.innerText = `Hurray! Your ${userChoice} beat ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        compScorePara.innerText = compScore;
        console.log("You lose");
        msg.innerText = `Oops! ${compChoice} beat your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};

const reset = () =>{
    resetContainer.addEventListener("click", ()=>{
        userScore = 0;
        compScore = 0;
        userScorePara.innerText = 0;
        compScorePara.innerText = 0;
        msg.innerText = "Game Reset!";
        msg.style.backgroundColor = "black";
    })
}

const playGame = (userChoice) =>{
    console.log("User choice = ",userChoice);
    const compChoice = genCompChoice();
    console.log('Comp choice = ', compChoice);

    if(userChoice === compChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper"? false : true;
        }
        else if(userChoice === "paper"){
            userWin = compChoice === "scissors" ? false : true;
        }
        else{
            userWin = compChoice === "rock" ? false : true;
        }
    showWinner(userWin,userChoice,compChoice);
    }
}

reset();

choices.forEach((choice) =>{
    choice.addEventListener("click", ()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})