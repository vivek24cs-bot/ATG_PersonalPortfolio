// ===== 1. Dark / Light Mode Toggle (Apple-style switch) =====
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  themeToggle.setAttribute("aria-pressed", isDark);
}

// Saved mode load karna
applyTheme(localStorage.getItem("theme") === "dark");

themeToggle.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark-mode");
  applyTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// ===== 2. Smooth Scrolling (navbar links) =====
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    document.querySelector(targetId).scrollIntoView({ behavior: "smooth" });
  });
});

// ===== 3. Contact Form Validation =====
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formMessage = document.getElementById("form-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "" || email === "" || message === "") {
    showMessage("All fields are required.", "error");
  } else if (name.length < 2) {
    showMessage("Name must be at least 2 characters long.", "error");
  } else if (!emailPattern.test(email)) {
    showMessage("Please enter a valid email address.", "error");
  } else if (message.length < 10) {
    showMessage("Message must be at least 10 characters long.", "error");
  } else {
    showMessage("Your message has been sent successfully!", "success");
    form.reset();
  }
});

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = type;
}