
// =====================================
// 1. DARK / LIGHT THEME TOGGLE
// =====================================

const themeToggle = document.getElementById("theme-toggle");

// Check previously saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme when the page loads
if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☀️";
} else {
    document.body.classList.remove("light-theme");
    themeToggle.textContent = "🌙";
}


// Change theme when button is clicked
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    // Check current theme
    const isLightMode = document.body.classList.contains("light-theme");

    if (isLightMode) {
        themeToggle.textContent = "☀️";
        localStorage.setItem("portfolio-theme", "light");
    } else {
        themeToggle.textContent = "🌙";
        localStorage.setItem("portfolio-theme", "dark");
    }

});


// =====================================
// 2. SMOOTH NAVIGATION
// =====================================

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// =====================================
// 3. CURRENT YEAR IN FOOTER
// =====================================

const footerText = document.querySelector(".footer p");

if (footerText) {
    const currentYear = new Date().getFullYear();

    footerText.textContent =
        `© ${currentYear} Kunal Baruah. Built with curiosity and code.`;
}


// =====================================
// 4. CONSOLE MESSAGE
// =====================================

console.log("Kunal's Portfolio Loaded Successfully!");

// =====================================
// OPPORTUNITY BUTTON POPUP
// =====================================

const opportunityDialog = document.getElementById("opportunity-dialog");
const opportunityButtons = document.querySelectorAll(".opportunity-button");
const dialogCloseButton = opportunityDialog
    ? opportunityDialog.querySelector(".dialog-close")
    : null;

opportunityButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        if (opportunityDialog) {
            const dialogMessage = opportunityDialog.querySelector("p");
            if (dialogMessage) {
                dialogMessage.textContent = button.dataset.message;
            }
            opportunityDialog.showModal();
        }
    });
});

if (dialogCloseButton) {
    dialogCloseButton.addEventListener("click", function () {
        opportunityDialog.close();
    });
}

if (opportunityDialog) {
    opportunityDialog.addEventListener("click", function (event) {
        if (event.target === opportunityDialog) {
            opportunityDialog.close();
        }
    });
}

// =====================================
// NAME TYPING EFFECT
// =====================================

const typingName = document.getElementById("typing-name");

const name = "Kunal Baruah";

let charIndex = 0;

function typeName() {
    if (charIndex < name.length) {
        typingName.textContent += name.charAt(charIndex);
        charIndex++;

        setTimeout(typeName, 150);
    }
}

if (typingName) {
    typeName();
}
