let userScore = 0;
let compScore = 0;

const divs = document.querySelectorAll(".div1");
const last = document.querySelector("#btn");
const uscore = document.querySelector("#user");
const cscore = document.querySelector("#comp");

divs.forEach((div1) => {
    div1.addEventListener("click", () => {
        const userClick = div1.getAttribute("id");
        playGame(userClick);
    });
}) 

const drawGame = () => {
    last.innerText = "Game was Draw!";
    last.style.backgroundColor = "black";
}

const playGame = (userClick) => {;
 const compClick = getCompClick();
 if(userClick === compClick){
    drawGame();
 }else{
    let userWin = true;
    if(userClick === "paper"){
        userWin = compClick === "scissors" ? false : true;
    }else if(userClick === "rock"){
        userWin = compClick === "paper" ? false : true ;
    }else{
        userWin = compClick === "rock" ? false : true ;
    }
    showWinner(userWin, userClick, compClick);
 }
}

const showWinner = (userWin, userClick, compClick) => {
    if(userWin){
        userScore++;
        uscore.innerText = userScore;
    last.innerText = "You Win! your " + userClick +  " beats " + compClick;
    last.style.backgroundColor = "green";
    }else{
        compScore++;
        cscore.innerText = compScore;
        last.innerText =  "You Lose! computer " + compClick + " beats " + userClick;
        last.style.backgroundColor = "red";
    }
}

const getCompClick = () => {
    const options = ["rock", "paper", "scissors"];
    let idx = Math.floor(Math.random() * 3);
    return options[idx];
} 
