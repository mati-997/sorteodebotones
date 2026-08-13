document.addEventListener('DOMContentLoaded', () => {
    const btnRed = document.getElementById('btn-red');
    const btnBlue = document.getElementById('btn-blue');
    const buttonContainer = document.getElementById('button-container');
    const resultContainer = document.getElementById('result-container');
    const resultMessage = document.getElementById('result-message');
    const btnReset = document.getElementById('btn-reset');

    function playGame() {
        // Hide the buttons
        buttonContainer.classList.add('hidden');
        
        // Randomly determine win or loss (50% chance)
        const isWin = Math.random() >= 0.5;
        
        // Update the UI based on the result
        if (isWin) {
            resultMessage.textContent = '¡Has ganado!';
            resultMessage.className = 'win';
        } else {
            resultMessage.textContent = '¡Has perdido!';
            resultMessage.className = 'lose';
        }
        
        // Show the result
        resultContainer.classList.remove('hidden');
    }

    function resetGame() {
        // Hide the result and show the buttons again
        resultContainer.classList.add('hidden');
        buttonContainer.classList.remove('hidden');
    }

    // Attach event listeners
    btnRed.addEventListener('click', playGame);
    btnBlue.addEventListener('click', playGame);
    btnReset.addEventListener('click', resetGame);
});
