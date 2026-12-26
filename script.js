// 1. Mobile navigation (event handling)
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menu-toggle");
menuToggle.addEventListener("click", function () {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 2. Dark mode (content modification)
const themeButton = document.getElementById("theme-toggle");
themeButton.addEventListener("click", function () {
  const dark = document.body.classList.toggle("dark");
  themeButton.textContent = dark ? "Light mode" : "Dark mode";
});

// 3. Menu filter (DOM manipulation)
const buttons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");
const count = document.getElementById("count");

function filterMenu(category) {
  let shown = 0;
  cards.forEach(function (card) {
    const match = category === "all" || card.dataset.category === category;
    card.classList.toggle("hidden", !match);
    if (match) shown++;
  });
  count.textContent = "Showing " + shown + " dishes";
}
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    buttons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");
    filterMenu(button.dataset.filter);
  });
});
filterMenu("all");

// 4. Contact form validation
const form = document.getElementById("contact-form");
const success = document.getElementById("success");

function check(id, isValid, message) {
  const input = document.getElementById(id);
  input.classList.toggle("invalid", !isValid);
  document.getElementById(id + "-error").textContent = isValid ? "" : message;
  return isValid;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  success.textContent = "";
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  const results = [
    check("name", name.length >= 3, "Please enter at least 3 characters."),
    check("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Please enter a valid email address."),
    check("phone", /^\d{11}$/.test(phone), "Phone number must be exactly 11 digits."),
    check("message", message.length >= 10, "Message must be at least 10 characters.")
  ];

  if (results.every(Boolean)) {
    success.textContent = "Thank you, " + name + "! Your message passed validation (demo form, nothing is sent).";
    form.reset();
  }
});

// Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Remove a field's error as soon as the user starts typing again
form.addEventListener("input", function (event) {
  event.target.classList.remove("invalid");
  document.getElementById(event.target.id + "-error").textContent = "";
});
