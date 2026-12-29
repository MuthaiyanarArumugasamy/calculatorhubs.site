/* MOBILE MENU */
const menuIcon = document.querySelector(".menu-icon");
const nav = document.querySelector("nav");
if (menuIcon && nav) {
    menuIcon.addEventListener("click", () => {
        nav.style.display = nav.style.display === "block" ? "none" : "block";
    });
}

/* SMOOTH SCROLL */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        const target = href.length > 1 && document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

/* ACTIVE NAVIGATION LINK */
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a").forEach(link => {
    if (link.getAttribute("href") === currentPage) link.classList.add("active");
});

/* BUTTON HOVER EFFECT */
document.querySelectorAll(".btn,.btn2").forEach(button => {
    button.addEventListener("mouseenter", () => button.style.transform = "scale(1.05)");
    button.addEventListener("mouseleave", () => button.style.transform = "scale(1)");
});

window.addEventListener("load", () => document.body.classList.add("loaded"));

/* ANIMATED COUNTERS (only for headings that contain a number) */
function animateCounter(counter) {
    const text = counter.textContent.trim();
    const number = parseInt(text.replace(/\D/g, ""), 10);
    if (isNaN(number)) return;
    const suffix = text.replace(/[0-9]/g, "");
    const step = Math.max(1, Math.ceil(number / 50));
    let count = 0;
    (function update() {
        count = Math.min(number, count + step);
        counter.textContent = count + suffix;
        if (count < number) requestAnimationFrame(update);
    })();
}

const statsSection = document.querySelector(".stats");
let counterStarted = false;
function startCounters() {
    if (statsSection && !counterStarted &&
        statsSection.getBoundingClientRect().top < window.innerHeight) {
        counterStarted = true;
        document.querySelectorAll(".stats-grid h2").forEach(animateCounter);
    }
}
window.addEventListener("scroll", startCounters);
window.addEventListener("load", startCounters);

/* SCROLL ANIMATION */
const cardSelector = ".category-card,.calculator-card,.latest-card,.article-card,.why-card,.faq-item";
const animatedElements = document.querySelectorAll(cardSelector);
function revealOnScroll() {
    animatedElements.forEach(item => {
        if (item.getBoundingClientRect().top < window.innerHeight - 40) {
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
        }
    });
}
animatedElements.forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = ".7s";
});
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* FLOATING BUTTONS */
function floatingButton(id, label, side, background) {
    const button = document.createElement("button");
    button.id = id;
    button.textContent = label;
    button.style.cssText = "position:fixed;bottom:20px;width:50px;height:50px;border:none;" +
        "border-radius:50%;color:#fff;font-size:22px;cursor:pointer;z-index:9999;";
    button.style[side] = "20px";
    button.style.background = background;
    document.body.appendChild(button);
    return button;
}

const topButton = floatingButton("topButton", "↑", "right", "#2563eb");
topButton.setAttribute("aria-label", "Back to top");
topButton.style.display = "none";
topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* HEADER SHADOW AND TOP BUTTON */
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
    topButton.style.display = window.scrollY > 300 ? "block" : "none";
    if (header) {
        header.style.boxShadow = window.scrollY > 50
            ? "0 5px 20px rgba(0,0,0,.15)"
            : "0 2px 10px rgba(0,0,0,.08)";
    }
});

/* FAQ ACCORDION */
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach(item => {
    const answer = item.querySelector("p");
    if (!answer) return;
    answer.style.display = "none";
    item.addEventListener("click", () => {
        const isOpen = answer.style.display === "block";
        faqItems.forEach(faq => {
            const p = faq.querySelector("p");
            if (p) p.style.display = "none";
        });
        answer.style.display = isOpen ? "none" : "block";
    });
});

/* NEWSLETTER (not connected to an email service yet) */
const newsletterForm = document.querySelector(".newsletter form");
if (newsletterForm) {
    newsletterForm.addEventListener("submit", e => {
        e.preventDefault();
        alert("Email subscriptions are coming soon. Please check back later.");
    });
}

/* DARK MODE (remembered on this device) */
const darkButton = floatingButton("darkMode", "🌙", "left", "#111827");
darkButton.setAttribute("aria-label", "Toggle dark mode");
function setDark(dark) {
    document.body.style.background = dark ? "#111827" : "";
    document.body.style.color = dark ? "#ffffff" : "";
    animatedElements.forEach(card => {
        card.style.background = dark ? "#1f2937" : "";
        card.style.color = dark ? "#ffffff" : "";
    });
    darkButton.textContent = dark ? "☀️" : "🌙";
}
let isDark = false;
try { isDark = localStorage.getItem("dark") === "1"; } catch (e) {}
if (isDark) setDark(true);
darkButton.addEventListener("click", () => {
    isDark = !isDark;
    setDark(isDark);
    try { localStorage.setItem("dark", isDark ? "1" : "0"); } catch (e) {}
});

/* CURRENT YEAR */
const yearElement = document.querySelector(".copyright p");
if (yearElement) {
    yearElement.textContent = "© " + new Date().getFullYear() +
        " CalculatorHubs.site. All Rights Reserved.";
}

/* SEARCH */
const pages = {
    "finance": "Finance-calculator.html",
    "health": "Health-calculator.html",
    "math": "Math-calculator.html",
    "education": "Education-calculator.html",
    "converter": "Converter-calculator.html",
    "converters": "Converter-calculator.html",
    "date": "Date%20%26%20Time-calculator.html",
    "home": "Home-calculator.html",
    "developer": "Developer-calculator.html",
    "loan eligibility": "calculators/loan-eligibility-calculator.html",
    "savings goal": "calculators/savings-goal-calculator.html",
    "inflation": "calculators/inflation-calculator.html",
    "emergency fund": "calculators/emergency-fund-calculator.html",
    "net worth": "calculators/net-worth-calculator.html",
    "quadratic": "calculators/quadratic-calculator.html",
    "matrix": "calculators/matrix-calculator.html",
    "variance": "calculators/variance-calculator.html",
    "pythagorean": "calculators/pythagorean-calculator.html",
    "prime": "calculators/prime-number-calculator.html"
};

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

function findPage(query) {
    const key = query.replace(/\s*calculator$/, "");
    if (Object.prototype.hasOwnProperty.call(pages, key)) return pages[key];

    // Otherwise match the calculator cards on this page
    const cards = [...document.querySelectorAll(".calculator-card")];
    const title = card => card.querySelector("h3").textContent.toLowerCase();
    const match = cards.find(c => title(c).startsWith(key)) ||
        cards.find(c => title(c).includes(key));
    return match ? match.querySelector("a").getAttribute("href") : null;
}

if (searchInput && searchButton) {
    searchButton.addEventListener("click", () => {
        const query = searchInput.value.toLowerCase().trim();
        if (!query || query === "calculator") {
            alert("Please type a calculator name.");
            return;
        }
        const page = findPage(query);
        if (page) window.location.href = page;
        else alert("Calculator not found!");
    });
    searchInput.addEventListener("keydown", e => {
        if (e.key === "Enter") searchButton.click();
    });
}
