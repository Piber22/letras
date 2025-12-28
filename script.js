// Elementos do DOM
const timerDisplay = document.getElementById('timer-display');
const messageEl = document.getElementById('message');
const pointBtn = document.getElementById('point-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const flashOverlay = document.getElementById('flash-overlay');
const pauseIcon = document.getElementById('pause-icon');

// Variáveis do cronômetro
let timeLeft = 10;
let timerInterval = null;
let isPaused = false;
let isAnimating = false;

// Inicializa o timer
function startTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    timerInterval = setInterval(() => {
        if (!isPaused && !isAnimating) {
            timeLeft--;
            updateDisplay();

            if (timeLeft <= 0) {
                timeExpired();
            }
        }
    }, 1000);
}

// Atualiza o display
function updateDisplay() {
    timerDisplay.textContent = timeLeft;
    timerDisplay.classList.add('pulse');
    setTimeout(() => {
        timerDisplay.classList.remove('pulse');
    }, 300);
}

// Tempo expirado
function timeExpired() {
    isAnimating = true;
    clearInterval(timerInterval);

    // Flash vermelho
    flashOverlay.classList.add('flash-red');
    messageEl.textContent = 'PASSOU A VEZ!';

    setTimeout(() => {
        flashOverlay.classList.remove('flash-red');
        messageEl.textContent = '';
        isAnimating = false;
        resetTimer();
    }, 1500);
}

// Ponto marcado
function pointScored() {
    if (isAnimating) return;

    isAnimating = true;
    clearInterval(timerInterval);

    // Flash verde
    flashOverlay.classList.add('flash-green');
    messageEl.textContent = 'PONTO!';

    setTimeout(() => {
        flashOverlay.classList.remove('flash-green');
        messageEl.textContent = '';
        isAnimating = false;
        resetTimer();
    }, 1500);
}

// Reseta o timer
function resetTimer() {
    timeLeft = 10;
    updateDisplay();
    isPaused = false;
    pauseIcon.textContent = '⏸';
    startTimer();
}

// Pausa/Resume
function togglePause() {
    if (isAnimating) return;

    isPaused = !isPaused;
    pauseIcon.textContent = isPaused ? '▶' : '⏸';
}

// Event Listeners
pointBtn.addEventListener('click', pointScored);
pauseBtn.addEventListener('click', togglePause);
resetBtn.addEventListener('click', resetTimer);

// Previne scroll no mobile
document.body.addEventListener('touchmove', (e) => {
    e.preventDefault();
}, { passive: false });

// Service Worker para PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker registrado'))
            .catch(err => console.log('Erro ao registrar Service Worker:', err));
    });
}

// Inicia o cronômetro
startTimer();