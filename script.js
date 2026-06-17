document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // THEME TOGGLE
    // =========================
    const themeBtn = document.getElementById("theme-toggle-btn");

    themeBtn?.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");

        const icon = themeBtn.querySelector("i");

        if (document.body.classList.contains("light-theme")) {
            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");
            localStorage.setItem("theme", "light");
        } else {
            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");
            localStorage.setItem("theme", "dark");
        }
    });

    if (localStorage.getItem("theme") === "light") {
        document.body.classList.add("light-theme");
    }

    // =========================
    // MOBILE MENU
    // =========================
    const hamburger = document.getElementById("hamburger-btn");
    const navLinks = document.getElementById("nav-links");

    hamburger?.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });

    // =========================
    // TYPEWRITER EFFECT
    // =========================
    const typewriter = document.getElementById("typewriter");

    const words = [
        "Full Stack Developer",
        "Data Analyst",
        "Java Developer",
        "Power BI Enthusiast",
        "Problem Solver"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        if (!typewriter) return;

        const currentWord = words[wordIndex];

        if (!deleting) {
            typewriter.textContent = currentWord.substring(0, charIndex++);
        } else {
            typewriter.textContent = currentWord.substring(0, charIndex--);
        }

        let speed = deleting ? 50 : 100;

        if (!deleting && charIndex === currentWord.length + 1) {
            speed = 1500;
            deleting = true;
        }

        if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();

    // =========================
    // STICKY HEADER
    // =========================
    const header = document.getElementById("site-header");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 80) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }
    });

    // =========================
    // ACTIVE NAV LINK
    // =========================
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            const top = section.offsetTop - 150;

            if (scrollY >= top) {
                current = section.getAttribute("id");
            }
        });

        navItems.forEach(link => {
            link.classList.remove("active");

            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });

    // =========================
    // SKILL BAR ANIMATION
    // =========================
    const skillBars = document.querySelectorAll(".skill-bar");

    const skillObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.width = entry.target.dataset.percent + "%";
            }
        });
    });

    skillBars.forEach(bar => skillObserver.observe(bar));

    // =========================
    // CIRCULAR PROGRESS
    // =========================
    const circles = document.querySelectorAll(".circle-fill");

    circles.forEach(circle => {
        const radius = circle.r.baseVal.value;
        const circumference = 2 * Math.PI * radius;

        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = circumference;

        const percent = circle.dataset.percent;

        const offset = circumference - (percent / 100) * circumference;

        setTimeout(() => {
            circle.style.strokeDashoffset = offset;
        }, 500);
    });

    // =========================
    // PROJECT FILTER
    // =========================
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projects = document.querySelectorAll(".project-card");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {

            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter;

            projects.forEach(project => {
                project.style.display =
                    (filter === "all" || project.dataset.category === filter)
                        ? "block"
                        : "none";
            });
        });
    });

    // =========================
    // CERTIFICATE LIGHTBOX
    // =========================
    const certCards = document.querySelectorAll(".cert-card");
    const lightbox = document.getElementById("cert-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxTitle = document.querySelector(".lightbox-title");
    const lightboxDetails = document.querySelector(".lightbox-details");
    const verifyBtn = document.querySelector(".lightbox-verify-btn");
    const closeBtn = document.getElementById("lightbox-close-btn");

    certCards.forEach(card => {
        card.addEventListener("click", () => {
            lightbox.classList.add("show");

            lightboxImg.src = card.dataset.img;
            lightboxTitle.textContent = card.querySelector("h3").textContent;
            lightboxDetails.textContent = card.dataset.desc;
            verifyBtn.href = card.dataset.url;
        });
    });

    closeBtn?.addEventListener("click", () => {
        lightbox.classList.remove("show");
    });

    lightbox?.addEventListener("click", e => {
        if (e.target === lightbox) {
            lightbox.classList.remove("show");
        }
    });

    // =========================
    // TOAST
    // =========================
    function showToast(message) {
        const toast = document.getElementById("toast");
        toast.textContent = message;
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }

    // =========================
    // EMAILJS INIT (v4)
    // =========================
    emailjs.init({
        publicKey: "TlLI8adLSnJyohJ3R"
    });

    // =========================
    // CONTACT FORM (EMAILJS)
    // =========================
    const form = document.getElementById("contact-form");

    form?.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("form-name").value.trim();
        const email = document.getElementById("form-email").value.trim();
        const subject = document.getElementById("form-subject").value.trim();
        const message = document.getElementById("form-message").value.trim();

        if (!name || !email || !subject || !message) {
            showToast("Please fill all fields ❌");
            return;
        }

        emailjs.send(
            "service_vluuf2a",
            "template_xncsy3e",
            {
                name,
                email,
                subject,
                message
            }
        )
        .then(() => {
            showToast("Email Sent Successfully ✅");
            form.reset();
        })
        .catch((error) => {
            console.log(error);
            showToast("Email Failed ❌");
        });
    });

    // =========================
    // ACHIEVEMENT COUNTER
    // =========================
    const counters = document.querySelectorAll(".achievement-number");

    counters.forEach(counter => {
        const target = +counter.dataset.target;
        let count = 0;

        const updateCounter = () => {
            const increment = target / 50;

            if (count < target) {
                count += increment;
                counter.innerText = Math.ceil(count);
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target;
            }
        };

        updateCounter();
    });

    // =========================
    // SMOOTH SCROLL
    // =========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", e => {
            e.preventDefault();

            document.querySelector(anchor.getAttribute("href"))
                .scrollIntoView({ behavior: "smooth" });
        });
    });

});