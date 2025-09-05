const display = document.getElementById("display");

let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;

function start() {

    if(!isRunning) {
    startTime = Date.now() - elapsedTime;
    timer = setInterval(update, 100);
    isRunning = true; 
    }
}

function stop() {

    if(isRunning) {
        clearInterval(timer);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
    }
}

function reset() {
    
    clearInterval(timer);
    elapsedTime = 0;
    startTime = 0;

    display.textContent = "00:00:00:00";

    isRunning = false;
}

function update() {
    currentTime = Date.now();
    elapsedTime = currentTime - startTime;

    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let mins = Math.floor(elapsedTime / (1000 * 60) % 60);
    let secs = Math.floor(elapsedTime / (1000) % 60);
    let milliSecs = Math.floor(elapsedTime % 1000 / 10);

    hours = String(hours).padStart(2,0);
    mins = String(mins).padStart(2,0);
    secs = String(secs).padStart(2,0);
    milliSecs = String(milliSecs).padStart(2,0);

    display.textContent = `${hours}:${mins}:${secs}:${milliSecs}`;
}

