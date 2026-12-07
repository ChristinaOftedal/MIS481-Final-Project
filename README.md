# Brickyard Cages Website Redesign (MIS 481, Project 2)

Academic redesign concept of [The Brickyard Cages](https://www.brickyardcages.com/)

For our MIS 481 final project, we redesigned the website for [The Brickyard Cages](https://www.brickyardcages.com/), an indoor batting cage facility in San Diego. This is a class project and isn't connected to the real business. No real bookings, payments or personal info are collected.

**Live site:** https://mis481finalprojectteam6.netlify.app
**Design reference:** our team's Figma Make prototype
**Colors:** navy, maroon, yellow, baby blue and white

## How this repo is set up
Each team member owns their page's HTML, CSS and JavaScript and works on their own branch, then opens a pull request into `main`. The shared header and footer styles live in `css/home.css`, which every page links to.

## Pages
| Page | Files | Owner |
| --- | --- | --- |
| Project overview | `index.html`, `css/index.css`, `js/index.js` | Christina Oftedal |
| About / The Dugout (story, coaches, FAQ) | `about.html`, `css/about.css`, `js/about.js` | Christina Oftedal |
| Home | `home.html`, `css/home.css`, `js/home.js` | Jordan |
| Lessons & Camps (rates, calculator, camps) | `services.html`, `css/services.css`, `js/calculator.js`, `js/camps.js` | Owen |
| Pro Shop | `shop.html`, `css/shop.css`, `js/shop.js` | Ahmed Abdi |
| Book & Contact | `book.html`, `css/book.css`, `js/booking.js` | Brennan |

## Main technology enhancement
**Online booking flow** (demo mode) on `book.html`: checks the visitor's details and shows a confirmation, replacing the old "call to prepay" process.

## Interactive features (JavaScript)
- `js/booking.js` – online booking flow with validation
- `js/calculator.js` – price calculator
- `js/camps.js` – camp filter by age and month
- `js/about.js` – FAQ accordion
- `js/shop.js` – product filter and cart counter
- Every page – mobile menu and auto-updating copyright year

## Team
| Role | Name |
| --- | --- |
| Project manager / GitHub coordinator | Christina Oftedal |
| Business analyst / UX researcher | Ahmed Abdi |
| UX/UI designer | Jordan |
| Front-end developer | Owen |
| Content, AI & quality specialist | Brennan |

## Credits
- Fonts: Inter and Oswald from Google Fonts
- Photos: Unsplash
- AI use is logged in `docs/ai-log.md`