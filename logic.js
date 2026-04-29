function calculateExpectedValue(outcomes) {
    return outcomes.reduce((sum, outcome) => sum + (outcome.probability * outcome.payout), 0);
}

function runSimulation(game, trials) {
    let totalPayout = 0;
    const history = [];
    
    for (let i = 1; i <= trials; i++) {
        const simResult = game.simulateOne();
        totalPayout += simResult.payout;
        history.push({
            trial: i,
            payout: simResult.payout,
            outcome: simResult.outcome,
            isWin: simResult.isWin,
            runningAverage: totalPayout / i
        });
    }
    
    return history;
}

function generateExplanation(game) {
    const ev = calculateExpectedValue(game.outcomes);
    
    let html = `<strong>Expected Value Breakdown:</strong><br>`;
    html += `<ul>`;
    
    game.outcomes.forEach(o => {
        const probPct = (o.probability * 100).toFixed(1);
        const contribution = (o.probability * o.payout).toFixed(2);
        html += `<li><strong>${o.description}:</strong> <br>
                 <span class="calc">${probPct}% chance &times; $${o.payout} = $${contribution}</span></li>`;
    });
    
    html += `</ul>`;
    html += `<strong style="color: var(--primary); font-size: 1.2em;">Total EV = $${ev.toFixed(2)}</strong>`;
    
    if (game.solution) {
        html += `<div style="margin-top: 25px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.1);">`;
        html += `<strong style="color: #f8fafc; font-size: 1.1em; display: flex; align-items: center; gap: 8px;"><span style="font-size: 1.3em;">💡</span> How to solve this:</strong><br>`;
        html += `<p style="margin-top: 10px; color: #cbd5e1; font-size: 1.05em; line-height: 1.6;">${game.solution}</p>`;
        html += `</div>`;
    }
    
    html += `<p style="margin-top: 25px; color: var(--text-muted); font-size: 0.95em;">
             <em>The Expected Value (EV) is the average amount you would expect to win per game if you played this scenario thousands of times. A fair price to pay to play this game is exactly its EV.</em></p>`;
             
    return html;
}
