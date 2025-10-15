let timeDisplay = document.getElementById('timer');
let startBtn = document.getElementById('start');
let pauseBtn = document.getElementById('pause');
let resetBtn = document.getElementById('reset');
let setTimeBtn = document.getElementById('set-time');
let timeInput = document.getElementById('time');
let alarmSound = document.getElementById('alarm-sound');
let themeToggle = document.getElementById('theme-toggle');

let countdown;
let totalTime = 25 * 60; // Default is 25 minutes
let remainingTime = totalTime;
let isRunning = false;

// Format time in MM:SS
function updateDisplay() {
  let minutes = Math.floor(remainingTime / 60);
  let seconds = remainingTime % 60;
  timeDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(
    seconds
  ).padStart(2, '0')}`;
}

// Start Timer
startBtn.addEventListener('click', () => {
  if (!isRunning) {
    isRunning = true;
    startBtn.disabled = true;
    countdown = setInterval(() => {
      remainingTime--;
      updateDisplay();
      if (remainingTime <= 0) {
        clearInterval(countdown);
        alarmSound.volume = 0.8;
        alarmSound.play();
        isRunning = false;
        startBtn.disabled = false;
      }
    }, 1000);
  }
});

// Pause Timer
pauseBtn.addEventListener('click', () => {
  clearInterval(countdown);
  isRunning = false;
  startBtn.disabled = false;
});

// Reset Timer
resetBtn.addEventListener('click', () => {
  clearInterval(countdown);
  remainingTime = totalTime;
  updateDisplay();
  isRunning = false;
  startBtn.disabled = false;
});

setTimeBtn.addEventListener('click', () => {
  let minutes = parseInt(timeInput.value);
  if (minutes && minutes > 0 && minutes <= 120) {
    totalTime = minutes * 60;
    remainingTime = totalTime;
    clearInterval(countdown);
    updateDisplay();
    isRunning = false;
    startBtn.disabled = false;
  } else {
    alert('Please enter a valid number between 1 and 120');
  }
});

// Dark Mode Toggle
themeToggle.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode');
});

//Initialize
updateDisplay();
