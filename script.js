
/* ==========================================
   RAJ DEVDA - BIRTHDAY SURPRISE
   JAVASCRIPT
========================================== */


/* ==========================================
   1. SCREEN NAVIGATION
========================================== */

const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {

    screens.forEach(screen => {

        screen.classList.remove("active");

    });

    const selectedScreen = document.getElementById(screenId);

    if (selectedScreen) {

        selectedScreen.classList.add("active");

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ==========================================
   2. NAVIGATION BUTTONS
========================================== */

const navigationButtons = document.querySelectorAll("[data-next]");

navigationButtons.forEach(button => {

    button.addEventListener("click", () => {

        const nextScreen = button.getAttribute("data-next");

        showScreen(nextScreen);

    });

});


/* ==========================================
   3. BALLOON POPPING GAME
========================================== */

const balloons = document.querySelectorAll(".balloon");

const balloonMessage = document.getElementById("balloonMessage");

const envelopeButton = document.getElementById("toEnvelope");

let poppedBalloons = 0;

balloons.forEach((balloon, index) => {

    balloon.addEventListener("click", () => {

        // Prevent clicking the same balloon twice

        if (balloon.classList.contains("popped")) {

            return;

        }

        // Pop animation

        balloon.classList.add("popped");

        poppedBalloons++;

        // Display individual birthday message

        balloonMessage.textContent =
            balloon.getAttribute("data-message");


        // All balloons popped

        if (poppedBalloons === balloons.length) {

            setTimeout(() => {

                balloonMessage.textContent =
                    "Amazing, Raj! You popped all the balloons! 🎉 Your birthday letter is waiting for you. ❤️";

                envelopeButton.classList.remove("hidden");

            }, 500);

        }

    });

});


/* ==========================================
   4. MOVE TO ENVELOPE SCREEN
========================================== */

envelopeButton.addEventListener("click", () => {

    showScreen("envelope");

});


/* ==========================================
   5. OPEN BIRTHDAY ENVELOPE
========================================== */

const openLetterButton = document.getElementById("openLetter");

const letterIcon = document.querySelector(".letter-icon");

openLetterButton.addEventListener("click", () => {

    // Prevent multiple clicks

    openLetterButton.disabled = true;

    // Letter opening animation

    letterIcon.style.transform =
        "translateY(-65px) scale(1.2) rotate(-8deg)";

    letterIcon.style.transition =
        "transform 0.7s ease";

    // Display birthday letter

    setTimeout(() => {

        showScreen("letter");

        openLetterButton.disabled = false;

    }, 700);

});


/* ==========================================
   6. FINAL BIRTHDAY SCREEN
========================================== */

const finalScreen = document.getElementById("final");


// Add floating hearts when final screen opens

const finalObserver = new MutationObserver(() => {

    if (finalScreen.classList.contains("active")) {

        createHearts();

    }

});

finalObserver.observe(finalScreen, {

    attributes: true,

    attributeFilter: ["class"]

});


/* ==========================================
   7. FLOATING HEART ANIMATION
========================================== */

function createHearts() {

    const existingHearts =
        finalScreen.querySelectorAll(".floating-heart");

    existingHearts.forEach(heart => heart.remove());


    const heartSymbols = ["❤️", "💗", "💕", "💖", "✨"];

    for (let i = 0; i < 12; i++) {

        const heart = document.createElement("div");

        heart.classList.add("floating-heart");

        heart.textContent =
            heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

        heart.style.position = "absolute";

        heart.style.left = Math.random() * 90 + "%";

        heart.style.bottom = "-20px";

        heart.style.fontSize =
            (15 + Math.random() * 18) + "px";

        heart.style.pointerEvents = "none";

        heart.style.zIndex = "2";

        heart.style.animation =
            `heartFloat ${3 + Math.random() * 3}s ease-out forwards`;

        finalScreen.appendChild(heart);

    }

}


/* ==========================================
   8. REPLAY BIRTHDAY SURPRISE
========================================== */

const replayButton = document.getElementById("replay");

replayButton.addEventListener("click", () => {

    // Reset balloon counter

    poppedBalloons = 0;


    // Reset all balloons

    balloons.forEach(balloon => {

        balloon.classList.remove("popped");

    });


    // Reset balloon message

    balloonMessage.textContent =
        "Tap all four balloons to unlock your next surprise.";


    // Hide envelope button

    envelopeButton.classList.add("hidden");


    // Reset envelope animation

    letterIcon.style.transform = "";


    // Reset envelope button

    openLetterButton.disabled = false;


    // Return to welcome screen

    showScreen("welcome");

});


/* ==========================================
   9. INITIAL WEBSITE SETUP
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    showScreen("welcome");

    console.log(
        "🎂 Happy Birthday Raj Devda! ❤️"
    );

});


/* ==========================================
   10. FLOATING HEART KEYFRAMES
========================================== */

// Add animation dynamically

const heartAnimation = document.createElement("style");

heartAnimation.textContent = `

@keyframes heartFloat {

    0% {

        transform: translateY(0) scale(0.5);

        opacity: 0;

    }

    20% {

        opacity: 1;

    }

    100% {

        transform: translateY(-450px) rotate(360deg) scale(1.3);

        opacity: 0;

    }

}

`;

document.head.appendChild(heartAnimation);


/* ==========================================
   END OF RAJ'S BIRTHDAY WEBSITE
========================================== */
