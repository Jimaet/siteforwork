/* ==========================================
            MENU
========================================== */

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if (menuToggle) {

    menuToggle.addEventListener("click", () => {

        nav.classList.toggle("active");
        menuToggle.classList.toggle("active");

    });

}


/* ==========================================
        CLOSE MENU AFTER CLICK
========================================== */

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        if (nav.classList.contains("active")) {

            nav.classList.remove("active");
            menuToggle.classList.remove("active");

        }

    });

});


/* ==========================================
        SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});


/* ==========================================
        HEADER ON SCROLL
========================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.background = "rgba(10,10,10,.95)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";

    } else {

        header.style.background = "rgba(10,10,10,.55)";
        header.style.boxShadow = "none";

    }

});


/* ==========================================
        BACK TO TOP BUTTON
========================================== */

const backTop = document.querySelector(".back-top");

if (backTop) {

    backTop.style.opacity = "0";
    backTop.style.pointerEvents = "none";

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            backTop.style.opacity = "1";
            backTop.style.pointerEvents = "all";

        } else {

            backTop.style.opacity = "0";
            backTop.style.pointerEvents = "none";

        }

    });

    backTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}


/* ==========================================
        ACTIVE MENU LINK
========================================== */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    document.querySelectorAll("nav a").forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ==========================================
        RIPPLE BUTTON EFFECT
========================================== */

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = diameter + "px";
        circle.style.height = diameter + "px";

        circle.style.left = e.offsetX - diameter / 2 + "px";
        circle.style.top = e.offsetY - diameter / 2 + "px";

        circle.classList.add("ripple");

        const ripple = this.querySelector(".ripple");

        if (ripple) {

            ripple.remove();

        }

        this.appendChild(circle);

    });

});
/* ==========================================
        SCROLL ANIMATION
========================================== */

const fadeElements = document.querySelectorAll(
    ".card, .service-card, .step, .review, .gallery img, .contacts-grid div"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

fadeElements.forEach(el => {

    el.classList.add("fade-in");
    observer.observe(el);

});


/* ==========================================
        COUNTER ANIMATION
========================================== */

const counters = document.querySelectorAll(".stat h2");

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = parseInt(counter.dataset.target);

        if (isNaN(target)) return;

        let value = 0;

        const speed = target / 120;

        const update = () => {

            value += speed;

            if (value < target) {

                counter.innerText = Math.floor(value);

                requestAnimationFrame(update);

            } else {

                counter.innerText = target;

            }

        };

        update();

        counterObserver.unobserve(counter);

    });

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});


/* ==========================================
        HERO PARALLAX
========================================== */

const heroImage = document.querySelector(".hero-right");

window.addEventListener("scroll", () => {

    if (!heroImage) return;

    const y = window.scrollY * 0.2;

    heroImage.style.transform = `translateY(${y}px)`;

});


/* ==========================================
        GALLERY LIGHTBOX
========================================== */

const galleryImages = document.querySelectorAll(".gallery img");

const overlay = document.createElement("div");

overlay.className = "lightbox";

overlay.innerHTML = `
    <span class="close-lightbox">&times;</span>
    <img src="" alt="">
`;

document.body.appendChild(overlay);

const lightboxImage = overlay.querySelector("img");

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        lightboxImage.src = image.src;

        overlay.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});

overlay.addEventListener("click", (e) => {

    if (
        e.target === overlay ||
        e.target.classList.contains("close-lightbox")
    ) {

        overlay.classList.remove("active");

        document.body.style.overflow = "";

    }

});


/* ==========================================
        ESC CLOSE LIGHTBOX
========================================== */

document.addEventListener("keydown", e => {

    if (e.key === "Escape") {

        overlay.classList.remove("active");

        document.body.style.overflow = "";

    }

});


/* ==========================================
        CARD TILT EFFECT
========================================== */

document.querySelectorAll(".service-card").forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateX = (y - rect.height / 2) / 18;

        const rotateY = (rect.width / 2 - x) / 18;

        card.style.transform = `
            perspective(900px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-8px)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


/* ==========================================
        RANDOM FLOAT EFFECT
========================================== */

document.querySelectorAll(".card").forEach((card, index) => {

    card.style.animationDelay = `${index * 0.12}s`;

});


/* ==========================================
        PRELOADER FADE
========================================== */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});
/* ==========================================
        TYPING EFFECT
========================================== */

const typingElement = document.querySelector(".hero-left p");

if (typingElement) {

    const text = typingElement.textContent;

    typingElement.textContent = "";

    let index = 0;

    function typing() {

        if (index < text.length) {

            typingElement.textContent += text.charAt(index);

            index++;

            setTimeout(typing, 25);

        }

    }

    window.addEventListener("load", () => {

        setTimeout(typing, 500);

    });

}


/* ==========================================
        REVIEW AUTO SLIDER
========================================== */

const reviewsContainer = document.querySelector(".reviews");

if (reviewsContainer) {

    let currentReview = 0;

    const reviews = [...reviewsContainer.children];

    if (reviews.length > 1) {

        reviews.forEach((review, index) => {

            if (index !== 0) {

                review.style.display = "none";

            }

        });

        setInterval(() => {

            reviews[currentReview].style.display = "none";

            currentReview++;

            if (currentReview >= reviews.length) {

                currentReview = 0;

            }

            reviews[currentReview].style.display = "block";

        }, 6000);

    }

}


/* ==========================================
        ACTIVE BUTTON ANIMATION
========================================== */

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px) scale(1.02)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "";

    });

});


/* ==========================================
        IMAGE LAZY LOADING
========================================== */

const images = document.querySelectorAll("img");

const imageObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const img = entry.target;

            img.classList.add("loaded");

            observer.unobserve(img);

        }

    });

});

images.forEach(img => {

    imageObserver.observe(img);

});


/* ==========================================
        COPY PHONE
========================================== */

document.querySelectorAll(".contacts-grid p").forEach(item => {

    if (item.textContent.includes("+7")) {

        item.style.cursor = "pointer";

        item.title = "Нажмите, чтобы скопировать";

        item.addEventListener("click", () => {

            navigator.clipboard.writeText(item.textContent);

            const old = item.textContent;

            item.textContent = "✓ Номер скопирован";

            setTimeout(() => {

                item.textContent = old;

            }, 2000);

        });

    }

});


/* ==========================================
        CURRENT YEAR
========================================== */

const footer = document.querySelector("footer p");

if (footer) {

    footer.innerHTML =
        `© ${new Date().getFullYear()} SecureVision. Все права защищены.`;

}


/* ==========================================
        FORM VALIDATION
========================================== */

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", e => {

        const inputs = form.querySelectorAll("input[required], textarea[required]");

        let valid = true;

        inputs.forEach(input => {

            if (!input.value.trim()) {

                valid = false;

                input.style.border = "2px solid red";

            } else {

                input.style.border = "";

            }

        });

        if (!valid) {

            e.preventDefault();

            alert("Пожалуйста, заполните все обязательные поля.");

        }

    });

}


/* ==========================================
        PREVENT DOUBLE CLICK
========================================== */

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", () => {

        button.style.pointerEvents = "none";

        setTimeout(() => {

            button.style.pointerEvents = "";

        }, 1000);

    });

});


/* ==========================================
        CONSOLE MESSAGE
========================================== */

console.log("%cSecureVision", "font-size:32px;color:#2fd16d;font-weight:bold;");

console.log("%cРазработка сайта завершена.", "font-size:16px;color:white;");
