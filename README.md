# Age Calculator

A simple, elegant web-based age calculator that calculates your exact age in years, months, and days based on your date of birth.

## Features

- **Easy Input**: Simple form to enter day, month, and year
- **Accurate Calculation**: Calculates exact age including months and days
- **Input Validation**: Validates all inputs and provides helpful error messages
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Beautiful UI**: Modern gradient design with smooth animations
- **Real-time Feedback**: Instant age calculation upon form submission

## How to Use

1. Open `index.html` in your web browser
2. Enter your date of birth:
   - **Day**: Enter a number between 1-31
   - **Month**: Enter a number between 1-12
   - **Year**: Enter a year between 1900 and current year
3. Click the "Calculate Age" button
4. Your age will be displayed in years, months, and days

## Project Structure

```
age-calculator/
├── index.html      # Main HTML file with form and result display
├── style.css       # Styling and responsive design
├── script.js       # Age calculation logic and form handling
└── README.md       # This file
```

## Files Description

### index.html
Contains the structure of the age calculator with:
- Input fields for day, month, and year
- Form validation
- Result display area
- Error message container

### style.css
Provides styling including:
- Modern gradient background
- Responsive form layout
- Smooth animations and transitions
- Mobile-friendly design
- Error state styling

### script.js
Handles all functionality:
- Form submission handling
- Age calculation algorithm
- Input validation
- Error handling and display
- Real-time input constraints

## Validation Rules

The calculator validates:
- Day must be 1-31
- Month must be 1-12
- Year must be 1900 or later, but not in the future
- Birth date cannot be in the future
- Birth date must be a valid calendar date

## Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Getting Started

Simply open the `index.html` file in any web browser. No installation or server setup required!

## Example

**Input:**
- Day: 15
- Month: 06
- Year: 1990

**Output:**
- Years: 34
- Months: 1
- Days: 21

(Results will vary based on current date)

## License

This project is free to use and modify.
