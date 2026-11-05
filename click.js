/* //script.js
let score = 0;
let time= 0;
let timerId;

document.getElementById('click-btn').addEventListener('click', function(){
    if (time > 0) {
        score++;
        document.getElementById('score').innerText =`Score: ${score}`
    }
});

function startTimer(){
    timerId = setInterval(function() {
        time--;
        document.getElementById('timer').innerText = `Time: ${time}s`;
        if (time === 0) {
            clearInterval(timerId);
            document.getElementById('click-btn').disabled = true;
            alert(`Game over! Your score is ${score}`);

        }
    }, 1000);
}

startTimer(); */
let scoreElement = document.querySelector('.scores');
let timeElement = document.querySelector('.time');
let highElement = document.querySelector('.high');
let score = 0;
let time = 30;
let timerId;
let highScore = localStorage.getItem('highScore') || 0;
if (highElement) highElement.innerHTML = highScore;
if (timeElement) timeElement.innerHTML = time;

function incrementscore() {
    if (time > 0) {
        score++;
        if (scoreElement) scoreElement.innerHTML = score;
    }
}

// Make only the game buttons clickable
document.querySelectorAll('button').forEach(button => {
    if (!button.classList.contains('start-btn')) {
        button.addEventListener('click', incrementscore);
    }
});

function startTimer() {
    timerId = setInterval(function() {
        time--;
        if (timeElement) timeElement.innerHTML = time;
        if (time === 0) {
            clearInterval(timerId);
            document.querySelectorAll('button').forEach(button => {
                if (!button.classList.contains('start-btn')) {
                    button.disabled = true;
                }
            });
            if (score > highScore) {
                highScore = score;
                localStorage.setItem('highScore', highScore);
                if (highElement) highElement.innerHTML = highScore;
            }
            alert(`Game over! Your score is ${score}`);
        }
    }, 1000);
}

startTimer();