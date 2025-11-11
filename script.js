// --- Account Data ---
// We start with an initial balance. In a real application, this would come from a database.
let currentBalance = 1000.00;

// --- Get HTML Elements ---
const balanceDisplay = document.getElementById('balanceDisplay');
const message = document.getElementById('message');
const amountInput = document.getElementById('amountInput');
const depositBtn = document.getElementById('depositBtn');
const withdrawBtn = document.getElementById('withdrawBtn');

// --- Event Listeners ---
// When the Deposit button is clicked, run the depositMoney function.
depositBtn.addEventListener('click', depositMoney);
// When the Withdraw button is clicked, run the withdrawMoney function.
withdrawBtn.addEventListener('click', withdrawMoney);


// --- Core Functions ---

// Function to handle deposits.
function depositMoney() {
    const amount = parseFloat(amountInput.value);

    // Validate the input amount.
    if (isNaN(amount) || amount <= 0) {
        showMessage('Please enter a valid positive amount.', 'orange');
        return;
    }

    // Update the balance.
    currentBalance += amount;
    
    // Update the screen display.
    updateDisplay();
    showMessage(`Successfully deposited $${amount.toFixed(2)}.`, 'green');

    // Clear the input field.
    amountInput.value = '';
}

// Function to handle withdrawals.
function withdrawMoney() {
    const amount = parseFloat(amountInput.value);

    // Validate the input amount.
    if (isNaN(amount) || amount <= 0) {
        showMessage('Please enter a valid positive amount.', 'orange');
        return;
    }

    // Check for sufficient funds.
    if (amount > currentBalance) {
        showMessage('Insufficient funds for this withdrawal.', 'red');
        return;
    }

    // Update the balance.
    currentBalance -= amount;

    // Update the screen display.
    updateDisplay();
    showMessage(`Successfully withdrew $${amount.toFixed(2)}.`, 'green');
    
    // Clear the input field.
    amountInput.value = '';
}

// --- Helper Functions ---

// A helper function to update the balance on the screen.
function updateDisplay() {
    balanceDisplay.textContent = `Balance: $${currentBalance.toFixed(2)}`;
}

// A helper function to show messages to the user.
function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}

// --- Initial Call ---
// Set the initial welcome message color when the page loads.
showMessage('Welcome!', '#00ff00'); // Use the default screen text color.