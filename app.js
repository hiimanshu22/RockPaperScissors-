
let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector('#msg')
const userScorePara = document.querySelector('#user-score')
const compScorePara = document.querySelector('#comp-score')
const resetBtn = document.querySelector('.reset')

const genCompChoice = () => {
  const options = ['rock', 'paper', 'scissors']
  let randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
}

const drawGame = () => {
  msg.innerText = 'Game is Draw. Play Again !!!'
  msg.style.backgroundColor = "#745e45ff";
}
const showWinner = (userWin, userChoice, compMove) => {
  if(userWin){
    userScore++ 
    userScorePara.innerText = `${userScore}`
    msg.innerText = `You Win! Your ${userChoice} beats ${compMove}`;
    msg.style.backgroundColor = "green";
  }else{
    compScore++
    compScorePara.innerText = `${compScore}`
    msg.innerText = `You Lose. ${compMove} beats your ${userChoice}`
    msg.style.backgroundColor = "red";
  }
}
const playGame = function(userChoice) {
  //Generate comp choice  
  const compMove = genCompChoice();
  if(userChoice === compMove){
    drawGame();
  }else{
    let userWin = true;
    if(userChoice === 'rock'){
      //paper, scissor
      userWin = compMove === 'paper' ? false : true
    }
    else if(userChoice === 'paper'){
      //rock, scissor
      userWin = compMove === 'scissors' ? false : true
    }
    else{
      //rock, paper
      userWin = compMove === 'rock' ? false : true
    }
    showWinner(userWin, userChoice, compMove);
  }
}
choices.forEach((choice) => {
  choice.addEventListener('click', () => {
    const userChoice = choice.getAttribute('id')
    playGame(userChoice)
  })
})
resetBtn.addEventListener('click', () => {
  userScore = 0
  userScorePara.innerText = `${userScore}`
  compScore = 0
  compScorePara.innerText = `${compScore}`
})