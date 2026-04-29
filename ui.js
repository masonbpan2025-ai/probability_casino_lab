let simulationChartInstance = null;
let histogramChartInstance = null;

function updateDealerMessage(message) {
    const dealerMsg = document.getElementById('dealerMessage');
    // Simple fade out/in effect for text change
    dealerMsg.style.opacity = 0;
    setTimeout(() => {
        dealerMsg.innerText = message;
        dealerMsg.style.opacity = 1;
    }, 200);
}

function updateProgress(current, total) {
    document.getElementById('gameCurrent').innerText = current;
    document.getElementById('gameTotal').innerText = total;
}

function resetUI() {
    document.getElementById('userPrice').value = '';
    
    const interactionSection = document.getElementById('interactionSection');
    interactionSection.classList.remove('hidden');
    // Trigger reflow for transition
    void interactionSection.offsetWidth; 
    interactionSection.style.opacity = 1;
    
    document.getElementById('resultsSection').classList.add('hidden');
    
    if (simulationChartInstance) {
        simulationChartInstance.destroy();
        simulationChartInstance = null;
    }
    if (histogramChartInstance) {
        histogramChartInstance.destroy();
        histogramChartInstance = null;
    }
}

function showResults(userPrice, ev, explanation, history, game) {
    const interactionSection = document.getElementById('interactionSection');
    interactionSection.style.opacity = 0;
    
    setTimeout(() => {
        interactionSection.classList.add('hidden');
        document.getElementById('resultsSection').classList.remove('hidden');

        const userDisplay = document.getElementById('userAnswerDisplay');
        const evDisplay = document.getElementById('correctEvDisplay');
        const verdict = document.getElementById('userVerdict');

        userDisplay.innerText = `$${userPrice.toFixed(2)}`;
        evDisplay.innerText = `$${ev.toFixed(2)}`;

        const diff = Math.abs(userPrice - ev);
        // Determine feedback based on accuracy
        if (diff < 0.01) {
            verdict.innerText = "Spot on! Perfect expected value.";
            verdict.style.color = "var(--success)";
        } else if (diff <= Math.max(ev * 0.2, 1)) {
            verdict.innerText = "Good estimate! You're very close.";
            verdict.style.color = "var(--warning)";
        } else {
            verdict.innerText = "You may have miscalculated the probabilities.";
            verdict.style.color = "var(--danger)";
        }

        document.getElementById('explanationBox').innerHTML = explanation;

        renderChart(history, ev, game);
    }, 300);
}

function renderChart(history, expectedValue, game) {
    const ctx = document.getElementById('simulationChart').getContext('2d');
    
    const labels = history.map(h => h.trial);
    const data = history.map(h => h.runningAverage);
    const evData = history.map(() => expectedValue);

    simulationChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Running Average Payout ($)',
                    data: data,
                    borderColor: '#38bdf8',
                    backgroundColor: 'rgba(56, 189, 248, 0.15)',
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 5,
                    fill: true,
                    tension: 0.1
                },
                {
                    label: 'Expected Value ($)',
                    data: evData,
                    borderColor: '#f472b6',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 0,
                    pointHoverRadius: 0,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 2500,
                easing: 'easeOutQuart'
            },
            interaction: {
                intersect: false,
                mode: 'index',
            },
            scales: {
                x: {
                    title: { display: true, text: 'Number of Trials', color: '#94a3b8', font: { family: 'Inter', size: 12 } },
                    ticks: { color: '#64748b', maxTicksLimit: 10 },
                    grid: { color: 'rgba(255,255,255,0.05)' }
                },
                y: {
                    title: { display: true, text: 'Average Payout ($)', color: '#94a3b8', font: { family: 'Inter', size: 12 } },
                    ticks: { color: '#64748b' },
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    // Ensure the Y axis has a reasonable scale even if EV is low
                    suggestedMin: 0,
                    suggestedMax: Math.max(expectedValue * 2, 10)
                }
            },
            plugins: {
                legend: { 
                    labels: { color: '#f8fafc', font: { family: 'Inter' } } 
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    titleFont: { family: 'Inter', size: 13 },
                    bodyFont: { family: 'Inter', size: 14 },
                    padding: 12,
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label.replace(' ($)', '') + ': $' + context.parsed.y.toFixed(2);
                        }
                    }
                }
            }
        }
    });

    const ctxHist = document.getElementById('histogramChart').getContext('2d');
    
    // Calculate outcome frequencies
    const domain = game.domain;
    const frequencies = {};
    const winMap = {};
    
    domain.forEach(d => {
        frequencies[d] = 0;
        winMap[d] = false; 
    });
    
    history.forEach(h => {
        frequencies[h.outcome]++;
        winMap[h.outcome] = h.isWin;
    });
    
    const histLabels = domain;
    const histData = domain.map(d => frequencies[d]);
    const bgColors = domain.map(d => winMap[d] ? 'rgba(56, 189, 248, 0.8)' : 'rgba(139, 92, 246, 0.4)');
    const borderColors = domain.map(d => winMap[d] ? '#38bdf8' : '#8b5cf6');

    histogramChartInstance = new Chart(ctxHist, {
        type: 'bar',
        data: {
            labels: histLabels,
            datasets: [{
                label: 'Occurrences',
                data: histData,
                backgroundColor: bgColors,
                borderColor: borderColors,
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 2500,
                easing: 'easeOutQuart'
            },
            scales: {
                x: {
                    title: { display: true, text: 'Outcome', color: '#94a3b8', font: { family: 'Inter', size: 12 } },
                    ticks: { color: '#64748b' },
                    grid: { display: false }
                },
                y: {
                    title: { display: true, text: 'Frequency (Trials)', color: '#94a3b8', font: { family: 'Inter', size: 12 } },
                    ticks: { color: '#64748b' },
                    grid: { color: 'rgba(255,255,255,0.05)' }
                }
            },
            plugins: {
                legend: { 
                    labels: { color: '#f8fafc', font: { family: 'Inter' } } 
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    titleFont: { family: 'Inter', size: 13 },
                    bodyFont: { family: 'Inter', size: 14 },
                    padding: 12,
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1
                }
            }
        }
    });
}
