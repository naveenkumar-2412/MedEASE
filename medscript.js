let meditationTimer;
let isPaused = false;
let timeRemaining;
let meditationTitle = '';

// Start Meditation session with time in minutes
function startMeditation(title, minutes) {
    meditationTitle = title;
    timeRemaining = minutes * 60;  // Convert minutes to seconds
    isPaused = false;
    document.getElementById('meditation-title').textContent = title;
    document.getElementById('meditation-timer').style.display = 'block';
    document.getElementById('timer').textContent = formatTime(timeRemaining);
    startCountdown();
}

// Countdown function that updates the timer every second
function startCountdown() {
    meditationTimer = setInterval(() => {
        if (!isPaused) {
            timeRemaining--;
            document.getElementById('timer').textContent = formatTime(timeRemaining);
            if (timeRemaining <= 0) {
                clearInterval(meditationTimer);
                alert(`${meditationTitle} meditation session completed!`);
            }
        }
    }, 1000);
}

// Format the time in MM:SS format
function formatTime(seconds) {
    let minutes = Math.floor(seconds / 60);
    let secondsRemaining = seconds % 60;
    return `${minutes}:${secondsRemaining < 10 ? '0' : ''}${secondsRemaining}`;
}

// Pause the meditation session
function pauseMeditation() {
    isPaused = true;
    clearInterval(meditationTimer);
}

// Stop the meditation session and reset the timer
function stopMeditation() {
    clearInterval(meditationTimer);
    document.getElementById('meditation-timer').style.display = 'none';
    alert(`${meditationTitle} session has been stopped.`);
}
