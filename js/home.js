// console.log("home.js is connected!");

// ===== MOBILE MENU TOGGLE =====

// Grab the hamburger button and the nav from the HTML using their ids
const menuBtn = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");

// Run this every time the hamburger is clicked
menuBtn.addEventListener("click", () => {
    // toggle() adds "open" if missing, removes it if present; returns true if now open
    const isOpen = nav.classList.toggle("open");

    // Tell screen readers whether the menu is open
    menuBtn.setAttribute("aria-expanded", isOpen);
});