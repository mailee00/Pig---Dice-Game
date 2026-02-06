'use strict';

//Selecting Elements -- Assigning HTML Elements to JS Variables
//querySelector can get classes and IDs, getElementByID is optimized for ids
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');
const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');
const diceEl = document.querySelector('.dice');

const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

//Starting COnditions
// score0El.textContent = 0;
// score1El.textContent = 0;

// diceEl.classList.add('hidden'); //don't include period when writing class for some reason here...
// const mainScores = [0, 0];
// let currentScore = 0;
// let activePlayer = 0;
// let playing = true;

let mainScores, currentScore, activePlayer, playing;

const init = function () {
  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;

  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');
  player0El.classList.add('player--active');
  player1El.classList.remove('player--active');

  diceEl.classList.add('hidden');
  mainScores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;
};
init();

const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

//Rolling Dice Functionality
btnRoll.addEventListener('click', function () {
  if (playing) {
    //1.Generate a Random Rice Roll
    const dice = Math.trunc(Math.random() * 6) + 1;
    console.log(dice);

    //2. Display Dice
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;

    //3. Check for Rolled 1. If true, switch to next player.
    if (dice !== 1) {
      //add dice to current score
      currentScore = currentScore + dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      //switch to next player
      switchPlayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    //1. Add current score to active player's score
    mainScores[activePlayer] += currentScore; //player 1's score equals player 1's score plus player 1's current score
    document.getElementById(`score--${activePlayer}`).textContent =
      mainScores[activePlayer];
    console.log(mainScores[activePlayer]);

    //2. check if player's score is >= 100;
    //Finish
    if (mainScores[activePlayer] >= 20) {
      playing = false;
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
      diceEl.classList.add('hidden');
    } else {
      //Switch to Next Player
      switchPlayer();
    }
  }
});

btnNew.addEventListener('click', init);
