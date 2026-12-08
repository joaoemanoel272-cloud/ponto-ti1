
const header = document.getElementById("header");
const progress = document.getElementById("progress");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// ==============================
// DADOS DE CONTATO - DEMONSTRAÇÃO
// ==============================

// NÚMERO FICTÍCIO: substituir pelo oficial.
const whatsappNumber = "5569999999999";

// E-MAIL FICTÍCIO: substituir pelo oficial.
const email = "contato@pontoti.com.br";

const phoneDisplay = "(69) 99999-9999";

// ==============================
// MENU E SCROLL
// ==============================

window.addEventListener("scroll", () => {

  header.classList.toggle("scrolled", window.scrollY > 20);

  const max =
    document.documentElement.scrollHeight - window.innerHeight;

  progress.style.width =
    max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";

}, { passive: true });

// Menu mobile
menuToggle.addEventListener("click", () => {

  const open = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.setAttribute(
    "aria-label",
    open ? "Fechar menu" : "Abrir menu"
  );

});

navLinks.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");

  });

});

// Fechar menu ao clicar fora
document.addEventListener("click", event => {

  if (
    !navLinks.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

});

// ==============================
// ANIMAÇÕES
// ==============================

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// ==============================
// WHATSAPP
// ==============================

const whatsapp = document.getElementById("whatsappBtn");

const message = encodeURIComponent(
  "Olá! Conheci o site da Ponto T.I. e gostaria de solicitar informações sobre os serviços e soluções de tecnologia."
);

whatsapp.href =
  `https://wa.me/${whatsappNumber}?text=${message}`;

whatsapp.target = "_blank";
whatsapp.rel = "noopener noreferrer";

// ==============================
// TELEFONE
// ==============================

const phoneLink = document.getElementById("phoneLink");
const phoneText = document.getElementById("phoneText");

phoneLink.href = `https://wa.me/${whatsappNumber}`;
phoneLink.target = "_blank";
phoneLink.rel = "noopener noreferrer";

phoneText.textContent = phoneDisplay;

// ==============================
// E-MAIL
// ==============================

const emailLink = document.getElementById("emailLink");
const emailText = document.getElementById("emailText");

emailLink.href = `mailto:${email}`;
emailText.textContent = email;

// ==============================
// ANO AUTOMÁTICO
// ==============================

document.getElementById("year").textContent =
  new Date().getFullYear();
