/*=========================================
        DOM ELEMENTS
=========================================*/
const header = document.querySelector("header");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll("nav a");
const fadeElements = document.querySelectorAll(
    ".advantage-card, .service-card, .workflow-card, .review, .contact-card, .stat-item"
);
/*=========================================
        PAGE LOADED
=========================================*/
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});
/*=========================================
        MOBILE MENU
=========================================*/
menuButton.addEventListener("click", () => {
    nav.classList.toggle("active");
    menuButton.classList.toggle("active");
});
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuButton.classList.remove("active");
    });
});
/*=========================================
        HEADER SCROLL
=========================================*/
window.addEventListener("scroll", () => {
    if(window.scrollY > 60){
        header.classList.add("scrolled");
    }else{
        header.classList.remove("scrolled");
    }
});
/*=========================================
        SMOOTH SCROLL
=========================================*/
navLinks.forEach(link => {
    link.addEventListener("click", e => {
        const href = link.getAttribute("href");
        if(!href.startsWith("#")) return;
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
            behavior:"smooth"
        });
    });
});
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});
fadeElements.forEach(element => {
    element.classList.add("fade-up");
    observer.observe(element);
});
const counters = document.querySelectorAll("[data-target]");
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const counter = entry.target;
        const target = +counter.dataset.target;
        let current = 0;
        const increment = Math.max(1, Math.ceil(target / 120));
        const update = () => {
            current += increment;
            if (current >= target) {
                counter.textContent = target;
                return;
            }
            counter.textContent = current;
            requestAnimationFrame(update);
        };
        update();
        counterObserver.unobserve(counter);
    });
}, {
    threshold: 0.5
});
counters.forEach(counter => {
    counterObserver.observe(counter);
});
const sections = document.querySelectorAll("section[id]");
const menuObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
            link.classList.toggle(
                "current",
                link.getAttribute("href") === `#${id}`
            );
        });
    });
}, {
    threshold: 0.55
});
sections.forEach(section => {
    menuObserver.observe(section);
});
const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = `
<span class="close-lightbox">&times;</span>
<img src="" alt="">
`;
document.body.appendChild(lightbox);
const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".close-lightbox");
galleryImages.forEach(image => {
    image.addEventListener("click", () => {
        lightboxImage.src = image.src;
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});
const closeLightbox = () => {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
};
closeButton.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});
document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        closeLightbox();
    }
});
document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", e => {
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        const rect = button.getBoundingClientRect();
        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;
        button.appendChild(ripple);
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});
const topButton = document.querySelector(".to-top");
window.addEventListener("scroll", () => {
    if (!topButton) return;
    topButton.style.opacity = window.scrollY > 500 ? "1" : "0";
    topButton.style.pointerEvents = window.scrollY > 500 ? "auto" : "none";
});
if (topButton) {
    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
menuButton.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
});
document.querySelectorAll("img").forEach(img => {
    img.loading = "lazy";
    img.decoding = "async";
});
const heroImage = document.querySelector(".hero-image");
window.addEventListener("mousemove", e => {
    if (!heroImage || window.innerWidth < 992) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    heroImage.style.transform = `
        translate(${x}px, ${y}px)
    `;
});
const hero = document.querySelector(".hero");
window.addEventListener("scroll", () => {
    if (!hero || window.innerWidth < 992) return;
    hero.style.backgroundPositionY = `${window.scrollY * 0.35}px`;
});
document.querySelectorAll(".service-card").forEach(card => {
    card.addEventListener("mousemove", e => {
        if (window.innerWidth < 992) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);
    });
});
let resizeTimer;
window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        document.body.classList.add("resized");
        setTimeout(() => {
            document.body.classList.remove("resized");
        }, 300);
    }, 150);
});
window.addEventListener("pageshow", () => {
    window.scrollTo({
        top: 0,
        behavior: "instant"
    });
});
document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", () => {
        if (nav.classList.contains("active")) {
            nav.classList.remove("active");
            menuButton.classList.remove("active");
            document.body.classList.remove("menu-open");
        }
    });
});
window.addEventListener("load", () => {
    document.body.classList.add("page-ready");
});
window.addEventListener("beforeunload", () => {
    window.scrollTo(0, 0);
});
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (prefersReducedMotion.matches) {
    document.documentElement.style.scrollBehavior = "auto";
}
window.addEventListener("resize", () => {
    if (window.innerWidth > 992) {
        nav.classList.remove("active");
        menuButton.classList.remove("active");
        document.body.classList.remove("menu-open");
    }
    if (lightbox.classList.contains("active")) {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
    }
});
document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    document.querySelectorAll(".ripple").forEach(ripple => ripple.remove());
});
window.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        nav.classList.remove("active");
        menuButton.classList.remove("active");
        document.body.classList.remove("menu-open");
    }
});
document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
        img.src = "images/no-image.webp";
    });
});
window.addEventListener("online", () => {
    console.log("Connection restored");
});
window.addEventListener("offline", () => {
    console.log("Connection lost");
});
requestAnimationFrame(() => {
    document.body.classList.add("app-ready");
});
console.log("%cSite initialized successfully", "color:#23d36b;font-size:14px;font-weight:bold;");
