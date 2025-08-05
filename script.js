let timerDisplay = document.getElementById("timer");
let startBtn = document.getElementById("startBtn");
let pauseBtn = document.getElementById("pauseBtn");
let resetBtn = document.getElementById("resetBtn");

let startTime = 0;
let elapsedTime = 0;
let interval;
let isRunning = false;

function updateTimer() {
  const time = Date.now() - startTime + elapsedTime;
  const totalSeconds = Math.floor(time / 1000);

  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');

  timerDisplay.textContent = `${hours}:${minutes}:${seconds}`;
}

startBtn.addEventListener("click", () => {
  if (!isRunning) {
    startTime = Date.now();
    interval = setInterval(updateTimer, 1000);
    isRunning = true;
  }
});

pauseBtn.addEventListener("click", () => {
  if (isRunning) {
    clearInterval(interval);
    elapsedTime += Date.now() - startTime;
    isRunning = false;
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  startTime = 0;
  elapsedTime = 0;
  isRunning = false;
  timerDisplay.textContent = "00:00:00";
});
