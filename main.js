let totalLost = 0;
let timeRemaining = 600; // 10 minutes in seconds
let timerInterval = null;
let randomizedGames = [];
let currentIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
    // Shuffle games
    randomizedGames = [...games].sort(() => Math.random() - 0.5);
    
    // Start Timer
    timerInterval = setInterval(updateTimer, 1000);
    
    // Initialize the first game
    initGame();

    // Event Listeners
    document.getElementById('submitBtn').addEventListener('click', onSubmit);
    document.getElementById('nextBtn').addEventListener('click', onNext);
    
    // Allow pressing Enter in the input field to submit
    document.getElementById('userPrice').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            onSubmit();
        }
    });
});

function updateTimer() {
    timeRemaining--;
    if (timeRemaining <= 0) {
        clearInterval(timerInterval);
        document.getElementById('timerDisplay').innerText = "0:00";
        showTimeUpScreen();
        return;
    }
    const m = Math.floor(timeRemaining / 60);
    const s = timeRemaining % 60;
    document.getElementById('timerDisplay').innerText = `${m}:${s < 10 ? '0' : ''}${s}`;
}

function initGame() {
    if (timeRemaining <= 0) return;
    
    // Loop around if we somehow finish all 50 games in 10 mins
    if (currentIndex >= randomizedGames.length) {
        randomizedGames = [...games].sort(() => Math.random() - 0.5);
        currentIndex = 0;
    }

    const game = randomizedGames[currentIndex];
    resetUI();
    updateDealerMessage(game.description);
}

function onSubmit() {
    if (timeRemaining <= 0) return;
    
    const priceInput = document.getElementById('userPrice').value;
    if (priceInput === '' || isNaN(priceInput) || parseFloat(priceInput) < 0) {
        alert("Please enter a valid positive number.");
        return;
    }
    
    const userPrice = parseFloat(priceInput);
    const game = randomizedGames[currentIndex];
    
    // Calculate values
    const ev = calculateExpectedValue(game.outcomes);
    const explanation = generateExplanation(game);
    
    // Calculate and add loss
    const loss = Math.abs(userPrice - ev);
    totalLost += loss;
    document.getElementById('totalLostDisplay').innerText = totalLost.toFixed(2);
    
    // Visual feedback for simulation running
    const btn = document.getElementById('submitBtn');
    const originalText = btn.innerText;
    btn.disabled = true;
    btn.innerText = "Simulating 1000 Trials...";

    // Run simulation (we use a timeout to let the UI update first)
    setTimeout(() => {
        const history = runSimulation(game, 1000);
        showResults(userPrice, ev, explanation, history, game);
        
        // Add a line explaining the loss incurred on this round in the verdict
        const verdict = document.getElementById('userVerdict');
        const lossText = `You lost $${loss.toFixed(2)} this round.`;
        verdict.innerHTML += `<br><span style="color: #f43f5e; font-size: 0.9em; display: block; margin-top: 5px;">${lossText}</span>`;
        
        // Reset button state
        btn.disabled = false;
        btn.innerText = originalText;
    }, 600);
}

function onNext() {
    if (timeRemaining <= 0) return;
    currentIndex++;
    initGame();
}

function showTimeUpScreen() {
    updateDealerMessage("Time's Up!");
    document.getElementById('interactionSection').classList.add('hidden');
    document.getElementById('resultsSection').classList.add('hidden');
    
    const board = document.querySelector('.game-board');
    
    const gameOverHTML = `
        <div style="text-align: center; padding: 60px 20px; color: var(--text-main); animation: fadeIn 0.5s ease-out;">
            <div style="font-size: 4em; margin-bottom: 20px;">⏰</div>
            <h2 style="font-size: 2.5em; color: var(--primary); margin-bottom: 20px;">Time's Up!</h2>
            <p style="font-size: 1.2em; margin-bottom: 10px; color: #cbd5e1;">Your total EV calculation error over 10 minutes:</p>
            <p style="font-size: 4em; color: #f43f5e; font-weight: 800; font-family: monospace; text-shadow: 0 0 20px rgba(244, 63, 94, 0.4); margin-bottom: 20px;">
                -$${totalLost.toFixed(2)}
            </p>
            <p style="color: #94a3b8; font-size: 1.1em; max-width: 500px; margin: 0 auto 30px auto;">
                In the Casino Lab, the closer your estimates are to the true mathematical Expected Value, the less money you bleed to the house!
            </p>
            <button onclick="location.reload()" class="btn primary-btn" style="font-size: 1.2em; padding: 15px 30px;">Play Again</button>
        </div>
    `;
    
    board.innerHTML = gameOverHTML;
}
