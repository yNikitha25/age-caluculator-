// Get form and result elements
const ageForm = document.getElementById('ageForm');
const resultContainer = document.getElementById('resultContainer');
const errorContainer = document.getElementById('errorContainer');
const errorMessage = document.getElementById('errorMessage');

// Get input fields
const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');

// Get result display elements
const yearsDisplay = document.getElementById('years');
const monthsDisplay = document.getElementById('months');
const daysDisplay = document.getElementById('days');

// Form submission event
ageForm.addEventListener('submit', function(e) {
    e.preventDefault();
    calculateAge();
});

function calculateAge() {
    // Get input values
    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);

    // Hide previous results and errors
    resultContainer.classList.add('hidden');
    errorContainer.classList.add('hidden');

    // Validate inputs
    if (!validateInputs(day, month, year)) {
        return;
    }

    // Create birth date
    const birthDate = new Date(year, month - 1, day);

    // Get current date
    const currentDate = new Date();

    // Check if birth date is in the future
    if (birthDate > currentDate) {
        showError('Birth date cannot be in the future');
        return;
    }

    // Check if the date is valid
    if (birthDate.getDate() !== day || 
        birthDate.getMonth() !== month - 1 || 
        birthDate.getFullYear() !== year) {
        showError('Please enter a valid date');
        return;
    }

    // Calculate age
    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();

    // Adjust for negative days
    if (days < 0) {
        months--;
        const previousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
        days += previousMonth.getDate();
    }

    // Adjust for negative months
    if (months < 0) {
        years--;
        months += 12;
    }

    // Display results
    yearsDisplay.textContent = years;
    monthsDisplay.textContent = months;
    daysDisplay.textContent = days;
    resultContainer.classList.remove('hidden');
}

function validateInputs(day, month, year) {
    // Check if all inputs are provided
    if (!day || !month || !year) {
        showError('Please fill in all fields');
        return false;
    }

    // Validate day
    if (day < 1 || day > 31) {
        showError('Day must be between 1 and 31');
        return false;
    }

    // Validate month
    if (month < 1 || month > 12) {
        showError('Month must be between 1 and 12');
        return false;
    }

    // Validate year
    const currentYear = new Date().getFullYear();
    if (year < 1900 || year > currentYear) {
        showError('Year must be between 1900 and ' + currentYear);
        return false;
    }

    return true;
}

function showError(message) {
    errorMessage.textContent = message;
    errorContainer.classList.remove('hidden');
}

// Real-time input formatting (optional enhancement)
dayInput.addEventListener('input', function() {
    if (this.value > 31) {
        this.value = 31;
    }
});

monthInput.addEventListener('input', function() {
    if (this.value > 12) {
        this.value = 12;
    }
});
