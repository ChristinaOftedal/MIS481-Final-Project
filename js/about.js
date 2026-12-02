// about.js - FAQ accordion on about.html (Christina)

// 1. Find the FAQ list and every question button inside it
const faqList = document.getElementById('faq-list');
const faqQuestions = faqList.querySelectorAll('.faq-question');

// 2. When a question is clicked, open it and close the others
faqQuestions.forEach(function (question) {
  question.addEventListener('click', function () {
    const answer = question.nextElementSibling;
    const isOpen = question.getAttribute('aria-expanded') === 'true';

    // Close every answer
    faqQuestions.forEach(function (other) {
      other.setAttribute('aria-expanded', 'false');
      other.nextElementSibling.classList.add('hidden');
    });

    // Open this one, unless it was already open
    if (!isOpen) {
      question.setAttribute('aria-expanded', 'true');
      answer.classList.remove('hidden');
    }
  });
});