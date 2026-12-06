// mobile menu - open/close the nav when the hamburger is clicked
const menuBtn = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen); // for screen readers
});

// footer year so the copyright doesn't go out of date (problem 5)
document.getElementById("year").textContent = new Date().getFullYear();