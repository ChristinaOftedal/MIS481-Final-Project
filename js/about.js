// about.js - FAQ, mobile menu and footer year

// FAQ - clicking a question opens its answer and closes the rest
const faqList = document.getElementById("faq-list");
const faqQuestions = faqList.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {
  question.addEventListener("click", function () {
    const answer = question.nextElementSibling;
    const isOpen = question.getAttribute("aria-expanded") === "true";

    // close all of them first
    faqQuestions.forEach(function (other) {
      other.setAttribute("aria-expanded", "false");
      other.nextElementSibling.classList.add("hidden");
    });

    // then open the one that was clicked (if it wasn't already open)
    if (!isOpen) {
      question.setAttribute("aria-expanded", "true");
      answer.classList.remove("hidden");
    }
  });
});

// mobile menu - open/close the nav when the hamburger is clicked
const menuBtn = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen); // for screen readers
});

// footer year so the copyright doesn't go out of date (problem 5)
document.getElementById("year").textContent = new Date().getFullYear();