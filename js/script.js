"use strict";

// Theme preference
const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navigationItems = [...navLinks.querySelectorAll("a")];
const sections = [...document.querySelectorAll("main section[id]")];
const backToTop = document.getElementById("backToTop");

function updateThemeIcon() {
    const light = body.classList.contains("light-mode");
    themeToggle.innerHTML = `<i class="fas fa-${light ? "moon" : "sun"}" aria-hidden="true"></i>`;
    themeToggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
}
try {
    if (localStorage.getItem("portfolio-theme") === "light") body.classList.add("light-mode");
} catch (_) { /* The site remains usable if browser storage is disabled. */ }
updateThemeIcon();
themeToggle.addEventListener("click", () => {
    const light = body.classList.toggle("light-mode");
    try { localStorage.setItem("portfolio-theme", light ? "light" : "dark"); } catch (_) {}
    updateThemeIcon();
});

// Responsive navigation
function setMenu(open) {
    navLinks.classList.toggle("active", open);
    menuToggle.innerHTML = `<i class="fas fa-${open ? "times" : "bars"}" aria-hidden="true"></i>`;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}
menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("active")));
navigationItems.forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("click", event => {
    if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navLinks.classList.contains("active")) {
        setMenu(false);
        menuToggle.focus();
    }
});
window.addEventListener("resize", () => { if (window.innerWidth > 768) setMenu(false); });

// Active section and back-to-top button
function updateScrollState() {
    let current = "home";
    for (const section of sections) {
        if (section.getBoundingClientRect().top <= 155) current = section.id;
    }
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) current = sections[sections.length - 1].id;
    navigationItems.forEach(link => {
        const active = link.getAttribute("href") === `#${current}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    });
    backToTop.classList.toggle("show", window.scrollY > 350);
}
window.addEventListener("scroll", updateScrollState, { passive: true });
window.addEventListener("resize", updateScrollState);
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }));
updateScrollState();

// Project screenshot preview
const imageDialog = document.getElementById("imageDialog");
const dialogImage = document.getElementById("dialogImage");
const imageCaption = document.getElementById("imageCaption");
let lastPreview = null;
document.querySelectorAll(".preview-trigger").forEach(button => {
    button.addEventListener("click", () => {
        if (typeof imageDialog.showModal !== "function") {
            window.open(button.dataset.image, "_blank", "noopener,noreferrer");
            return;
        }
        lastPreview = button;
        dialogImage.src = button.dataset.image;
        dialogImage.alt = button.dataset.caption;
        imageCaption.textContent = button.dataset.caption;
        imageDialog.showModal();
    });
});
document.getElementById("closeDialog").addEventListener("click", () => imageDialog.close());
imageDialog.addEventListener("click", event => { if (event.target === imageDialog) imageDialog.close(); });
imageDialog.addEventListener("close", () => { if (lastPreview) lastPreview.focus(); });

// Automatic footer year
document.getElementById("currentYear").textContent = new Date().getFullYear();
