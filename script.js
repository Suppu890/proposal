
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. SCREEN NAVIGATION
    // =================================

    const screens = document.querySelectorAll(".screen");

    function showScreen(screenId) {
        screens.forEach((screen) => {
            screen.classList.remove("active");
        });

        const nextScreen = document.getElementById(screenId);

        if (nextScreen) {
            nextScreen.classList.add("active");

            // Show floating hearts on final screen
            if (screenId === "final") {
                createHearts();
            }
        } else {
            console.error("Screen not found:", screenId);
        }
    }

    // Open next screen when a navigation button is clicked
    document.querySelectorAll("[data-next]").forEach((button) => {
        button.addEventListener("click", function () {
            const nextScreen = this.getAttribute("data-next");
            showScreen(nextScreen);
        });
    });


    // =================================
    // 2. BALLOON INTERACTION
    // =================================

    const balloons = document.querySelectorAll(".balloon");
    const balloonMessage = document.getElementById("balloonMessage");
    const toEnvelope = document.getElementById("toEnvelope");

    let poppedCount = 0;

    balloons.forEach((balloon) => {

        balloon.addEventListener("click", function () {

            // Prevent popping the same balloon twice
            if (this.classList.contains("popped")) {
                return;
            }

            this.classList.add("popped");
            poppedCount++;

            // Display balloon message
            if (balloonMessage) {
                balloonMessage.textContent =
                    this.getAttribute("data-message") ||
                    "Happy Birthday, Raj! 🎉";
            }

            // Show next button after all balloons are popped
            if (poppedCount === balloons.length && toEnvelope) {
                toEnvelope.classList.remove("hidden");
            }

        });

    });


    // =================================
    // 3. GO TO ENVELOPE SCREEN
    // =================================

    if (toEnvelope) {
        toEnvelope.addEventListener("click", function () {
            showScreen("envelope");
        });
    }


    // =================================
    // 4. OPEN THE BIRTHDAY LETTER
    // =================================

    const openLetter = document.getElementById("openLetter");

    if (openLetter) {
        openLetter.addEventListener("click", function () {

            const letterIcon = document.querySelector(".letter-icon");

            if (letterIcon) {
                letterIcon.classList.add("opened");
            }

            setTimeout(function () {
                showScreen("letter");
            }, 700);

        });
    }


    // =================================
    // 5. FLOATING HEARTS
    // =================================

    function createHearts() {

        const finalScreen = document.getElementById("final");

        if (!finalScreen) return;

        // Avoid creating duplicate hearts
        if (finalScreen.querySelector(".floating-hearts")) return;

        const heartContainer = document.createElement("div");
        heartContainer.className = "floating-hearts";

        for (let i = 0; i < 12; i++) {

            const heart = document.createElement("span");

            heart.innerHTML = "❤️";
            heart.className = "floating-heart";

            heart.style.left = Math.random() * 100 + "%";
            heart.style.animationDelay = Math.random() * 5 + "s";
            heart.style.animationDuration =
                (4 + Math.random() * 4) + "s";

            heartContainer.appendChild(heart);
        }

        finalScreen.appendChild(heartContainer);
    }


    // =================================
    // 6. REPLAY THE SURPRISE
    // =================================

    const replayButton = document.getElementById("replay");

    if (replayButton) {

        replayButton.addEventListener("click", function () {

            // Reset balloons
            balloons.forEach((balloon) => {
                balloon.classList.remove("popped");
            });

            poppedCount = 0;

            // Reset balloon message
            if (balloonMessage) {
                balloonMessage.textContent = "";
            }

            // Hide envelope button again
            if (toEnvelope) {
                toEnvelope.classList.add("hidden");
            }

            // Reset envelope animation
            const letterIcon = document.querySelector(".letter-icon");

            if (letterIcon) {
                letterIcon.classList.remove("opened");
            }

            // Remove old hearts
            const heartContainer =
                document.querySelector(".floating-hearts");

            if (heartContainer) {
                heartContainer.remove();
            }

            // Return to welcome screen
            showScreen("welcome");

        });

    }


    // =================================
    // 7. START WEBSITE
    // =================================

    showScreen("welcome");

});
