// =============================================
// EXECUTIVE BARBER — SCRIPT
// =============================================

const loader = document.getElementById("loader");
const header = document.getElementById("header");
const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");

// Loader
window.addEventListener("load", () => {
    setTimeout(() => {
        if (loader) loader.classList.add("hide");
    }, 500);
});

// Header on scroll
function updateHeader() {
    if (!header) return;

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", updateHeader);
updateHeader();

// Mobile menu
if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
        nav.classList.toggle("mobile");

        if (nav.classList.contains("mobile")) {
            menuButton.textContent = "×";
            menuButton.setAttribute("aria-label", "Fechar menu");
        } else {
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-label", "Abrir menu");
        }
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("mobile");
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-label", "Abrir menu");
        });
    });
}

// Reveal animations
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });
        }
    });
});
