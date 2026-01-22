const tapScreen = document.getElementById("tapScreen");
const invitation = document.getElementById("invitation");
const music = document.getElementById("weddingMusic");

// Keep music playing across pages using localStorage
let musicStarted = localStorage.getItem("musicStarted") === "true";

function startMusic() {
    if (!musicStarted) {
        music.play().catch(() => {});
        musicStarted = true;
        localStorage.setItem("musicStarted", "true");
    }
}

// TAP SCREEN
tapScreen.addEventListener("click", () => {
    startMusic(); // music starts here
    tapScreen.classList.add("fade-out");
    setTimeout(() => {
        tapScreen.style.display = "none";
        invitation.classList.remove("hidden");
    }, 1000);
});

// Countdown
const weddingTimestamp = new Date("2026-04-25T17:00:00-04:00").getTime();
setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingTimestamp - now;

    document.getElementById("days").innerText = Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24)));
    document.getElementById("hours").innerText = Math.max(0, Math.floor((distance / (1000 * 60 * 60)) % 24));
    document.getElementById("minutes").innerText = Math.max(0, Math.floor((distance / (1000 * 60)) % 60));
}, 1000);

// Scroll reveal
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".fade-scroll").forEach(el => observer.observe(el));

// If user returns to index.html, continue music
document.addEventListener("DOMContentLoaded", () => {
    if (musicStarted) music.play().catch(() => {});
});
