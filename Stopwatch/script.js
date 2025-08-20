let time = 0;
let running = false;
let timerInterval;
const timeDisplay = document.getElementById('time');
const lapsContainer = document.getElementById('laps');

function formatTime(time) {
    let hours = Math.floor(time / 3600);
    let minutes = Math.floor((time % 3600) / 60);
    let seconds = time % 60;

    return `${hours.toString().padStart(2,'0')}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
}

function startTimer() {
    if (!running) {
        running = true;
        timerInterval = setInterval(() => {
            time++;
            timeDisplay.textContent = formatTime(time);
        }, 1000);
    }
}

function pauseTimer() {
    running = false;
    clearInterval(timerInterval);
}

function resetTimer() {
    running = false;
    clearInterval(timerInterval);
    time = 0;
    timeDisplay.textContent = '00:00:00';
    lapsContainer.innerHTML = '';
}

function recordLap() {
    const lapTime = formatTime(time);
    const lapElement = document.createElement('p');
    lapElement.textContent = lapTime;
    lapsContainer.appendChild(lapElement);
}

document.getElementById('startBtn').addEventListener('click', startTimer);
document.getElementById('pauseBtn').addEventListener('click', pauseTimer);
document.getElementById('resetBtn').addEventListener('click', resetTimer);
document.getElementById('lapBtn').addEventListener('click', recordLap);
