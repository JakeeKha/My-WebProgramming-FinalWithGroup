// js/validation.js

document.addEventListener("DOMContentLoaded", () => {
    
    // ----------------------------------------------------
    // 1. Registration Form Validation (register.html)
    // ----------------------------------------------------
    const registerForm = document.querySelector(".register-card form");
    
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Prevent actual submission for this phase
            
            // Clear previous errors
            clearErrors(registerForm);

            const fullName = document.getElementById("full-name");
            const email = document.getElementById("email");
            const password = document.getElementById("password");
            const confirmPassword = document.getElementById("confirm-password");

            let isValid = true;

            // Validate Name
            if (fullName.value.trim() === "") {
                showError(fullName, "Full name is required.");
                isValid = false;
            }

            // Validate Email Format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                showError(email, "Please enter a valid email address.");
                isValid = false;
            }

            // Validate Password Length
            if (password.value.length < 8) {
                showError(password, "Password must be at least 8 characters.");
                isValid = false;
            }

            // Validate Passwords Match
            if (password.value !== confirmPassword.value) {
                showError(confirmPassword, "Passwords do not match.");
                isValid = false;
            }

            if (isValid) {
                // Show success state
                showSuccess(registerForm, "Account created successfully! (Demo only)");
                registerForm.reset();
            }
        });
    }

    // ----------------------------------------------------
    // 2. Review Form Validation (book_details.html)
    // ----------------------------------------------------
    const reviewForm = document.querySelector(".review-form-card form");

    if (reviewForm) {
        reviewForm.addEventListener("submit", (e) => {
            e.preventDefault();

            clearErrors(reviewForm);

            const name = document.getElementById("reviewer-name");
            const rating = document.getElementById("review-rating");
            const title = document.getElementById("review-title");
            const feedback = document.getElementById("review-feedback");

            let isValid = true;

            if (name.value.trim() === "") {
                showError(name, "Please enter your name.");
                isValid = false;
            }

            if (rating.value === "") {
                showError(rating, "Please select a rating.");
                isValid = false;
            }

            if (title.value.trim() === "") {
                showError(title, "Please provide a review headline.");
                isValid = false;
            }

            if (feedback.value.trim().length < 10) {
                showError(feedback, "Feedback must be at least 10 characters long.");
                isValid = false;
            }

            if (isValid) {
                showSuccess(reviewForm, "Review published successfully! (Demo only)");
                reviewForm.reset();
            }
        });
    }

    // --- Helper Functions for Validation ---

    function showError(inputElement, message) {
        // Add CSS class for styling
        inputElement.classList.add("is-invalid");
        
        // Create or find the error message element
        let errorElement = inputElement.nextElementSibling;
        if (!errorElement || !errorElement.classList.contains("error-message")) {
            errorElement = document.createElement("span");
            errorElement.className = "error-message";
            inputElement.parentNode.insertBefore(errorElement, inputElement.nextSibling);
        }
        
        errorElement.textContent = message;
    }

    function clearErrors(formElement) {
        // Remove error classes
        formElement.querySelectorAll(".is-invalid").forEach(el => el.classList.remove("is-invalid"));
        
        // Remove error message elements
        formElement.querySelectorAll(".error-message").forEach(el => el.remove());

        // Remove previous success messages
        const oldSuccess = formElement.querySelector(".success-message");
        if (oldSuccess) oldSuccess.remove();
    }

    function showSuccess(formElement, message) {
        const successMsg = document.createElement("div");
        successMsg.className = "success-message";
        successMsg.textContent = message;
        // Insert at top of form
        formElement.insertBefore(successMsg, formElement.firstChild);
        
        // Auto-remove message after 3 seconds
        setTimeout(() => successMsg.remove(), 3000);
    }
});