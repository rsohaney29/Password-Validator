const readline = require('readline-sync');

function isValidPassword(password) {
    // Check if the password is at least 8 characters long
    if (password.length < 8) {
        return false;
    }

    // Check for at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
        return false;
    }

    // Check for at least one number
    if (!/[0-9]/.test(password)) {
        return false;
    }

    return true;
}

let password;

do {
    password = readline.question("Please enter a password: ");

    if (isValidPassword(password)) {
        console.log("Success! Your password is valid.");
    } else {
        console.log("Your password does not meet the requirements. Please try again.");
    }
} while (!isValidPassword(password));
