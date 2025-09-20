// ================= Preloader =================
const preloader = document.getElementById("preloader");
const preloaderMsg = preloader?.querySelector("p");
const progressBarFill = document.getElementById("progressBarFill");
const messages = ["Loading ideas…", "Building dreams…", "Unleashing creativity…", "Welcome to Kid Crafters!"];
let msgIndex = 0;

function typeWriterEffect(text, i = 0) {
  if (!preloaderMsg) return;
  if (i < text.length) {
    preloaderMsg.textContent = text.substring(0, i + 1);
    setTimeout(() => typeWriterEffect(text, i + 1), 80);
  } else {
    setTimeout(() => cycleMessages(), 1000);
  }
}

function cycleMessages() {
  msgIndex = (msgIndex + 1) % messages.length;
  preloaderMsg.textContent = "";
  typeWriterEffect(messages[msgIndex]);
}

if (preloader) {
  typeWriterEffect(messages[0]);
  let progress = 0;
  const interval = setInterval(() => {
    progress += 5;
    if (progressBarFill) progressBarFill.style.width = progress + "%";
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => preloader.style.display = "none", 500);
    }
  }, 150);
}

// ================= Dark Mode =================
const darkToggle = document.getElementById("darkModeToggle");
if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
}

// ================= Quotes =================
const quoteBox = document.getElementById("quoteBox");
const quotes = [
  "Dream big, start small, act now.",
  "Every idea starts with imagination.",
  "You’re never too young to change the world.",
  "Innovation is child’s play when you believe."
];
if (quoteBox) {
  let i = 0;
  setInterval(() => {
    quoteBox.textContent = quotes[i];
    i = (i + 1) % quotes.length;
  }, 3000);
}

// ================= Fade-In =================
const fadeElements = document.querySelectorAll(".fade-in-element");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.2 });
fadeElements.forEach(el => observer.observe(el));

// ================= Word Counter =================
const textarea = document.getElementById("idea");
const counter = document.querySelector(".word-counter");
if (textarea && counter) {
  textarea.addEventListener("input", () => {
    const words = textarea.value.trim().split(/\s+/).filter(Boolean).length;
    counter.textContent = words + " words";
  });
}

// ================= Form Submit + Confetti =================
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    confettiLaunch();
    alert("🎉 Thank you for your submission!");
    form.reset();
    if (counter) counter.textContent = "0 words";
  });
}

// ================= Animated Placeholders =================
const placeholders = [
  "Describe your amazing idea...",
  "What problem does it solve?",
  "Who will it help?",
  "How will you make it real?"
];
let phIndex = 0;
if (textarea) {
  setInterval(() => {
    textarea.setAttribute("placeholder", placeholders[phIndex]);
    phIndex = (phIndex + 1) % placeholders.length;
  }, 3000);
}

// ================= Mascot =================
const mascot = document.getElementById("mascot");
if (mascot) {
  mascot.addEventListener("click", () => {
    alert("💡 Hi! Keep innovating, future entrepreneur!");
  });
}
