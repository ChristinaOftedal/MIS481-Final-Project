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



// Who are we + Hours section

// ===== TODAY'S HOURS: open/closed + highlight today =====

// Opening and closing hour for each day (24-hour clock). 0 = Sunday
const hours = {
    0: [9, 19],   // Sun 9am–7pm
    1: [12, 21],  // Mon 12pm–9pm
    2: [12, 21],
    3: [12, 21],
    4: [12, 21],
    5: [12, 21],
    6: [9, 19]    // Sat 9am–7pm
};

const now = new Date();          // current date and time
const today = now.getDay();      // 0–6
const hourNow = now.getHours() + now.getMinutes() / 60;  // e.g. 14.5 = 2:30pm

// 1) Highlight today's row
const todayRow = document.querySelector(`#hours-list li[data-day="${today}"]`);
if (todayRow) todayRow.classList.add("today");

// 2) Show Open Now or Closed
const [open, close] = hours[today];
const statusEl = document.getElementById("open-status");

if (hourNow >= open && hourNow < close) {
    statusEl.textContent = "Open Now";
    statusEl.classList.remove("closed");
} else {
    statusEl.textContent = "Closed";
    statusEl.classList.add("closed");
}


// ===== FOOTER YEAR =====
// Fills in the current year automatically so the © never goes out of date
document.getElementById("year").textContent = new Date().getFullYear();