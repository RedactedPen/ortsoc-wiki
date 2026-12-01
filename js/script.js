document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("login-form");

    const password = document.getElementById("password");
    
    const togglePassword = document.getElementById("toggle-password");
    
    const loginMessage = document.getElementById("login-message");


    togglePassword.addEventListener.Listener("click", () => {

        if (password.type === "password") {

            password.type = "text";

            togglePassword.textContent = "Hide";
        } else {
            
            password.type = "password";

            togglePassword.textContent = "Show";
        }
    });

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        loginMessage.textContent = "Form submitted successfully" + "Wiki.js authentication is not connected yet.";

        form.requestFullscreen();

        password.type = "password";

        togglePassword.textContent = "Show";
    });
});