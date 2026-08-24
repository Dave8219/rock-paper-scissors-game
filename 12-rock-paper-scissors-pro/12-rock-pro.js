let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
    };
    
    
    updateScoreElement();
    
    /*
    if (!score) {
    score = {
    wins: 0,
    losses: 0,
    ties: 0
    }
    };
    */
    
    
    let isAutoPlaying = false;
let intervalId;




//arrow functions better for shorthand, shorter code
//const autoPlay = () => { };

//this regular function with an arrow function is easier to read; better for hoisting
function autoPlay() {
    if (!isAutoPlaying) {
        intervalId = setInterval(() => {
            const playerMove = pickComputerMove();
    playGame(playerMove);
        }, 1000);
        isAutoPlaying = true;
        document.querySelector('.js-autoplay-button').innerText = 'Stop Playing'; 
    } else {
clearInterval(intervalId);
isAutoPlaying = false;
document.querySelector('.js-autoplay-button').innerText = 'Auto Play';
    }
}

  

document.querySelector('.js-autoplay-button').addEventListener('click', () => {
autoPlay();
});





document.querySelector('.js-reset-score-button').addEventListener('click', () => {
    showResetConfirmation();
});

//one large function
function showResetConfirmation () {
document.querySelector('.js-reset-confirmation').innerHTML = `Are you sure you want to reset the score?
    <button class="js-yes-button">Yes</button>
    <button class="js-no-button">No</button>`;

document.querySelector('.js-yes-button').addEventListener('click', () => {
    resetScore();
    hideResetConfirmation();
});
    
document.querySelector('.js-no-button').addEventListener('click', () => {
    hideResetConfirmation();
});
}
//

function hideResetConfirmation() {
    document.querySelector('.js-reset-confirmation').innerHTML = '';

}




document.querySelector('.js-rock-button').addEventListener('click', () => {
    playGame('rock');
}); 


document.querySelector('.js-paper-button').addEventListener('click', () => {
    playGame('paper');
}); 


document.querySelector('.js-scissors-button').addEventListener('click', () => {
    playGame('scissors');
}); 




document.body.addEventListener('keydown', (event) => {
    if (event.key === 'r') {
playGame('rock');
    } else if (event.key === 'p') {
playGame('paper');
    }
    else if (event.key === 's') {
        playGame('scissors');
    }
    else if (event.key === 'a') {
        autoPlay();
}
else if (event.key === 'Shift') {
!autoPlay();
}
else if (event.key === 'Backspace') {
    showResetConfirmation();
    keyChoice(); 
        }        
});



function keyChoice() {
document.body.addEventListener('keydown', (event) => {

    if (event.key === 'y') {
    resetScore();
    hideResetConfirmation();
    }
    
    else if (event.key === 'n') {
    hideResetConfirmation();
    }
})};





    function playGame(playerMove) {
      let result = ''; 
      computerMove = pickComputerMove();
      if (playerMove === 'scissors') {
        if (computerMove === 'rock') {
          result = 'You lose';
          } else if (computerMove === 'paper') {
          result = 'You win';
          } else if (computerMove === 'scissors') {
          result = 'Tie';
          }
            }
          
    
     else if (playerMove === 'paper') {
    
        if (computerMove === 'rock') {
        result = 'You win';
        } else if (computerMove === 'paper') {
        result = 'Tie';
        } else if (computerMove === 'scissors') {
        result = 'You lose';
        }
          
    }
      
    else if (playerMove === 'rock') {
    
            if (computerMove === 'rock') {
            result = 'Tie';
            } else if (computerMove === 'paper') {
            result = 'You lose';
            } else if (computerMove === 'scissors') {
            result = 'You win';
            }
    
    }
    
    
    
    if (result === 'You win') {
    score.wins += 1;
    }
    else if (result === 'You lose') {
    score.losses += 1;
    }
    else if (result === 'Tie') {
    score.ties += 1;
    }
    
    
    localStorage.setItem('score', JSON.stringify(score));
    
    
    updateScoreElement();
    
    
    document.querySelector('.js-result').innerHTML = result;
    
    document.querySelector('.js-moves').innerHTML =`You chose ${playerMove}
    <img src="my-images/${playerMove}-emoji.png" class="my-move">
    Computer chose ${computerMove}
    <img src="my-images/${computerMove}-emoji.png" class="my-move">`;


    
     
     /*NO NEED FOR POP UP SINCE SCORE IS NOW DISPLAYED ON PAGE: REMOVE "ALERT"
     alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}
    Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`);
    */ 
    
    }
    
    
    
    function updateScoreElement() {
      document.querySelector('.js-score')
      .innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
    }
    
    
    function resetScore() {
                score.wins = 0;
                score.losses = 0;
                score.ties = 0;
                localStorage.removeItem('score');
                updateScoreElement();
            }
    
    
    
    function pickComputerMove() {
      const randomNumber = Math.random();
      let computerMove = '';
    
      if (randomNumber >= 0 && randomNumber < 1 / 3) 
        {
        computerMove = 'rock';
        } 
        else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
        computerMove = 'paper';
        }
        else if (randomNumber >= 2 / 3 && randomNumber < 1) {
        computerMove = 'scissors';
        }
    
        return computerMove;
    }
    
    