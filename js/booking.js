// booking.js - Role 5 (Content, AI & quality specialist)
// Online booking flow - demo mode
// No information is sent or stored.

document.addEventListener("DOMContentLoaded", function () {
  const bookingForm = document.getElementById("booking-form");
  const bookingConfirmation = document.getElementById("booking-confirmation");
  const bookingAgain = document.getElementById("booking-again");
  const bookingDate = document.getElementById("booking-date");

  if (!bookingForm) {
    return;
  }

  setMinimumDate();
  preselectService();

  bookingForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    clearErrors();

    if (!validateBooking()) {
      return;
    }

    const formData = new FormData(bookingForm);

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams(formData).toString()
      });

      if (!response.ok) {
        throw new Error("Form submission failed.");
      }

      showConfirmation();
    } catch (error) {
      console.error(error);
      alert("There was a problem submitting your request. Please try again.");
    }
  });

  const bookingFields = bookingForm.querySelectorAll("input, select");

  bookingFields.forEach(function (field) {
    field.addEventListener("input", function () {
      clearFieldError(field.id);
    });

    field.addEventListener("change", function () {
      clearFieldError(field.id);
    });
  });

  if (bookingAgain) {
    bookingAgain.addEventListener("click", function () {
      bookingForm.reset();
      clearErrors();
      bookingConfirmation.classList.add("hidden");
      bookingForm.classList.remove("hidden");
      setMinimumDate();
      preselectService();
      document.getElementById("booking-name").focus();
    });
  }

  // Prevent past dates from being selected.
  function setMinimumDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const todayString = year + "-" + month + "-" + day;

    bookingDate.min = todayString;
  }

  // Preselect a service from URLs such as book.html?service=cage.
  function preselectService() {
    const bookingService = document.getElementById("booking-service");
    const urlParameters = new URLSearchParams(window.location.search);
    const requestedService = urlParameters.get("service");

    if (!requestedService) {
      return;
    }

    const validServices = ["cage", "hitting", "pitching", "camp", "team"];

    if (validServices.includes(requestedService)) {
      bookingService.value = requestedService;
    }
  }

  // Validate all booking fields.
  function validateBooking() {
    const bookingName = document.getElementById("booking-name").value.trim();
    const bookingEmail = document.getElementById("booking-email").value.trim();
    const bookingPhone = document.getElementById("booking-phone").value.trim();
    const bookingService = document.getElementById("booking-service").value;
    const bookingDateValue = document.getElementById("booking-date").value;
    const bookingTime = document.getElementById("booking-time").value;

    let formIsValid = true;

    if (bookingName.length < 2) {
      showError("booking-name", "Please enter your name.");
      formIsValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(bookingEmail)) {
      showError("booking-email", "Please enter a valid email address.");
      formIsValid = false;
    }

    // Phone is optional, but it must contain 10 digits if entered.
    if (bookingPhone !== "") {
      const phoneDigits = bookingPhone.replace(/\D/g, "");

      if (phoneDigits.length !== 10) {
        showError("booking-phone", "Phone number must contain 10 digits.");
        formIsValid = false;
      }
    }

    if (bookingService === "") {
      showError("booking-service", "Please choose a service.");
      formIsValid = false;
    }

    if (bookingDateValue === "") {
      showError("booking-date", "Please choose a date.");
      formIsValid = false;
    } else if (isPastDate(bookingDateValue)) {
      showError("booking-date", "Please choose today or a future date.");
      formIsValid = false;
    }

    if (bookingTime === "") {
      showError("booking-time", "Please choose a time.");
      formIsValid = false;
    }

    if (!formIsValid) {
      const firstInvalidField = bookingForm.querySelector('[aria-invalid="true"]');

      if (firstInvalidField) {
        firstInvalidField.focus();
      }
    }

    return formIsValid;
  }

  // Show an error below a field.
  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + "-error");

    field.setAttribute("aria-invalid", "true");

    if (error) {
      error.textContent = message;
    }
  }

  // Clear one field's error.
  function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + "-error");

    if (field) {
      field.removeAttribute("aria-invalid");
    }

    if (error) {
      error.textContent = "";
    }
  }

  // Clear all form errors.
  function clearErrors() {
    const errorMessages = bookingForm.querySelectorAll(".form-error");

    errorMessages.forEach(function (error) {
      error.textContent = "";
    });

    const fields = bookingForm.querySelectorAll("input, select");

    fields.forEach(function (field) {
      field.removeAttribute("aria-invalid");
    });
  }

  // Check whether the chosen date is before today.
  function isPastDate(dateValue) {
    const selectedDate = new Date(dateValue + "T00:00:00");
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return selectedDate < today;
  }

  // Hide the form and display the demo confirmation.
  function showConfirmation() {
    const name = document.getElementById("booking-name").value.trim();
    const serviceSelect = document.getElementById("booking-service");
    const date = document.getElementById("booking-date").value;
    const time = document.getElementById("booking-time").value;

    const firstName = name.split(/\s+/)[0];
    const serviceName = serviceSelect.options[serviceSelect.selectedIndex].text;
    const formattedDate = formatDate(date);
    const formattedTime = formatTime(time);
    const confirmationMessage = bookingConfirmation.querySelector(".booking-confirmation-message");

    confirmationMessage.textContent =
      "Thanks, " + firstName +
      "! Your demo request for " + serviceName +
      " on " + formattedDate +
      " at " + formattedTime +
      " has been validated.";

    bookingForm.classList.add("hidden");
    bookingConfirmation.classList.remove("hidden");
    bookingConfirmation.focus();
  }

  // Convert YYYY-MM-DD into a readable date.
  function formatDate(dateValue) {
    const dateParts = dateValue.split("-");
    const year = Number(dateParts[0]);
    const month = Number(dateParts[1]) - 1;
    const day = Number(dateParts[2]);
    const date = new Date(year, month, day);

    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }

  // Convert 24-hour time into 12-hour time.
  function formatTime(timeValue) {
    const timeParts = timeValue.split(":");
    const hour = Number(timeParts[0]);
    const minute = timeParts[1];
    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;

    return displayHour + ":" + minute + " " + period;
  }
});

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

// ===== FOOTER YEAR =====
// Fills in the current year automatically so the © never goes out of date
document.getElementById("year").textContent = new Date().getFullYear();
