// =====================================================
// 5 STAR MURUNGAI COMMISSION MANDI
// SARO.JS
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    /* =================================================
       MOBILE MENU
    ================================================= */

    const menuBtn = document.getElementById("menuBtn");
    const navMenu = document.getElementById("navMenu");

    if (menuBtn && navMenu) {

        menuBtn.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            if (navMenu.classList.contains("active")) {
                menuBtn.textContent = "✕";
            } else {
                menuBtn.textContent = "☰";
            }

        });

    }


    /* =================================================
       CLOSE MOBILE MENU AFTER CLICKING LINK
    ================================================= */

    const navLinks = document.querySelectorAll(".nav-menu a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (navMenu) {
                navMenu.classList.remove("active");
            }

            if (menuBtn) {
                menuBtn.textContent = "☰";
            }

        });

    });


    /* =================================================
       HEADER SCROLL EFFECT
    ================================================= */

    const header = document.getElementById("header");

    window.addEventListener("scroll", function () {

        if (!header) return;

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });


    /* =================================================
       SCROLL REVEAL
    ================================================= */

    const revealElements = document.querySelectorAll(
        ".info-card, .variety-card, .contact-card, .about-content, .about-image, .service-content, .service-visual, .shop-image"
    );

    const revealObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });


    /* =================================================
       CURRENT YEAR
    ================================================= */

    const yearElement = document.querySelector(".footer-bottom p");

    if (yearElement) {

        const currentYear = new Date().getFullYear();

        yearElement.innerHTML =
            "© " + currentYear +
            " 5 STAR Murungai Commission Mandi. All Rights Reserved.";

    }


    /* =================================================
       IMAGE FALLBACK
       If an image is missing, show a simple placeholder
    ================================================= */

    const images = document.querySelectorAll("img");

    images.forEach(function (image) {

        image.addEventListener("error", function () {

            image.style.display = "none";

            const parent = image.parentElement;

            if (parent) {

                parent.classList.add("image-missing");

                if (!parent.querySelector(".image-placeholder")) {

                    const placeholder =
                        document.createElement("div");

                    placeholder.className = "image-placeholder";

                    placeholder.innerHTML =
                        "🌿<br><span>Photo Coming Soon</span>";

                    parent.appendChild(placeholder);

                }

            }

        });

    });


    /* =================================================
       SMOOTH SCROLL
    ================================================= */

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

        anchor.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                const headerHeight =
                    header ? header.offsetHeight : 0;

                const targetPosition =
                    target.getBoundingClientRect().top +
                    window.pageYOffset -
                    headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });

            }

        });

    });

});