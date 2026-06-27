/* ===============================
        MOBILE NAVBAR
================================= */

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

if(menuBtn && navMenu){
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}


/* ===============================
        ACTIVE MENU ON SCROLL
================================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });

});


/* ===============================
        HEADER SHADOW
================================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if(window.scrollY > 80){
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";
    } else {
        navbar.style.boxShadow = "none";
    }
});


/* ===============================
        HERO TYPING EFFECT
================================= */

const typingText = [
    "Learning",
    "Growing",
    "and Exploring"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

const heroText = document.querySelector(".hero-content h2");

function typeEffect(){

    if(!heroText) return;

    if(count === typingText.length){
        count = 0;
    }

    currentText = typingText[count];
    letter = currentText.slice(0, ++index);

    heroText.textContent = letter;

    if(letter.length === currentText.length){
        count++;
        index = 0;
        setTimeout(typeEffect, 1500);
    } else {
        setTimeout(typeEffect, 120);
    }
}

typeEffect();


/* ===============================
        SCROLL REVEAL ANIMATION
================================= */

const revealElements = document.querySelectorAll(
    ".title, .about-container, .journey-item, .card, .gallery img, .contact-box"
);

function revealOnScroll(){

    revealElements.forEach(el => {

        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){
            el.classList.add("show");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


/* ===============================
        BACK TO TOP BUTTON
================================= */

const topBtn = document.createElement("button");
topBtn.innerHTML = "↑";
topBtn.classList.add("top-btn");
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
    topBtn.classList.toggle("show", window.scrollY > 500);
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});