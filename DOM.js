let hours = 0;
let minutes = 0;
let seconds = 0;
let timer = null;

function updateDisplay() {
    const display = document.getElementById('display');
    const h = hours.toString().padStart(2, '0');
    const m = minutes.toString().padStart(2, '0');
    const s = seconds.toString().padStart(2, '0');
    display.textContent = `${h}:${m}:${s}`;
}

function start() {
    if (timer !== null) return; // 
    timer = setInterval(() => {
        seconds++;
        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }
        if (minutes === 60) {
            minutes = 0;
            hours++;
        }
        updateDisplay();
    }, 1000);
}

function stop() {
    clearInterval(timer);
    timer = null;
}


function reset() {
    stop();
    hours = 0;
    minutes = 0;
    seconds = 0;
    updateDisplay();
}

updateDisplay();