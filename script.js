// PERSONALIZE THESE THREE VALUES BEFORE PUBLISHING
const CONFIG = {
  name: "Bestie",
  letterOpening: "Happy Birthday! I hope your day is filled with laughter, little surprises and all the things that make you smile."
};

document.title = `A Birthday Surprise for ${CONFIG.name}`;
document.getElementById("heroName").textContent = CONFIG.name;
document.getElementById("letterName").textContent = CONFIG.name;
document.getElementById("letterText").textContent = CONFIG.letterOpening;

const screens = [...document.querySelectorAll(".screen")];
function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({top: 0, behavior: "smooth"});
}
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});

let popped = 0;
document.querySelectorAll(".balloon").forEach(balloon => {
  balloon.addEventListener("click", () => {
    if (balloon.classList.contains("popped")) return;
    balloon.classList.add("popped");
    popped++;
    document.getElementById("balloonMessage").textContent = balloon.dataset.message;
    if (popped === 4) {
      document.getElementById("balloonMessage").textContent = "You found every message! Your next surprise is ready. 💗";
      document.getElementById("toEnvelope").classList.remove("hidden");
    }
  });
});
document.getElementById("toEnvelope").addEventListener("click", () => showScreen("envelope"));
document.getElementById("openLetter").addEventListener("click", () => {
  const icon = document.querySelector(".letter-icon");
  icon.style.transform = "translateY(-45px) scale(1.12)";
  setTimeout(() => showScreen("letter"), 450);
});
document.getElementById("replay").addEventListener("click", () => {
  popped = 0;
  document.querySelectorAll(".balloon").forEach(b => b.classList.remove("popped"));
  document.getElementById("toEnvelope").classList.add("hidden");
  document.getElementById("balloonMessage").textContent = "Tap all four balloons to unlock the next surprise.";
  document.querySelector(".letter-icon").style.transform = "";
  showScreen("welcome");
});
