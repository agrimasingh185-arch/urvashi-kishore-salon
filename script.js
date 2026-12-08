
/* =================================
   URVASHI KISHORE MAKEUP STUDIO
   WEBSITE INTERACTIONS
================================= */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "×" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    const navItems = navLinks.querySelectorAll("a");

    navItems.forEach(function (item) {

        item.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* EXPANDABLE SERVICE CATEGORIES */

const serviceButtons = document.querySelectorAll(".service-toggle");

serviceButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const serviceId = button.getAttribute("data-service");
        const serviceContent = document.getElementById(serviceId);

        const isAlreadyOpen =
            button.getAttribute("aria-expanded") === "true";

        serviceButtons.forEach(function (otherButton) {

            const otherId = otherButton.getAttribute("data-service");
            const otherContent = document.getElementById(otherId);

            otherButton.setAttribute("aria-expanded", "false");

            if (otherContent) {
                otherContent.hidden = true;
            }

        });

        if (!isAlreadyOpen && serviceContent) {

            serviceContent.hidden = false;
            button.setAttribute("aria-expanded", "true");

        }

    });

});


/* THREE-SLIDE FEATURE SECTION */

const heroSection = document.querySelector(".hero");
const marquee = document.querySelector(".marquee");

if (heroSection && marquee) {

    const slider = document.createElement("section");

    slider.className = "style-slider";

    slider.innerHTML = `
        <div class="slider-top">
            <span class="slider-label">A WORLD OF BEAUTY & ARTISTRY</span>
            <span class="slider-count">
                <span id="currentSlide">01</span> / 03
            </span>
        </div>

        <div class="slider-window">

            <div class="slider-slide active">
                <h2>
                    EVERY FACE.<br>
                    <span>A CANVAS.</span>
                </h2>
                <p>
                    Makeup artistry for celebrations, special occasions
                    and personal expression.
                </p>
            </div>

            <div class="slider-slide">
                <h2>
                    GOOD HAIR.<br>
                    <span>GOOD MOOD.</span>
                </h2>
                <p>
                    Explore hairstyling, hair treatments and
                    services for your hair.
                </p>
            </div>

            <div class="slider-slide">
                <h2>
                    CREATE IT.<br>
                    <span>LEARN IT.</span>
                </h2>
                <p>
                    Discover makeup, hair and nail courses
                    and develop your beauty skills.
                </p>
            </div>

        </div>

        <div class="slider-controls">

            <button class="slider-button previous-slide"
                aria-label="Previous slide">←</button>

            <button class="slider-button next-slide"
                aria-label="Next slide">→</button>

            <div class="slider-dots">
                <button class="slider-dot active"
                    aria-label="Go to slide 1"></button>

                <button class="slider-dot"
                    aria-label="Go to slide 2"></button>

                <button class="slider-dot"
                    aria-label="Go to slide 3"></button>
            </div>

        </div>
    `;

    marquee.insertAdjacentElement("afterend", slider);


    const slides = slider.querySelectorAll(".slider-slide");
    const dots = slider.querySelectorAll(".slider-dot");

    const previousButton = slider.querySelector(".previous-slide");
    const nextButton = slider.querySelector(".next-slide");

    const currentSlideText = slider.querySelector("#currentSlide");

    let currentIndex = 0;
    let sliderTimer;


    function showSlide(index) {

        slides[currentIndex].classList.remove("active");
        dots[currentIndex].classList.remove("active");

        currentIndex = (index + slides.length) % slides.length;

        slides[currentIndex].classList.remove("active");

        // Restart the slide animation
        void slides[currentIndex].offsetWidth;

        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");

        currentSlideText.textContent =
            String(currentIndex + 1).padStart(2, "0");

    }


    function restartSliderTimer() {

        clearInterval(sliderTimer);

        sliderTimer = setInterval(function () {

            showSlide(currentIndex + 1);

        }, 5000);

    }


    previousButton.addEventListener("click", function () {

        showSlide(currentIndex - 1);
        restartSliderTimer();

    });


    nextButton.addEventListener("click", function () {

        showSlide(currentIndex + 1);
        restartSliderTimer();

    });


    dots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {

            showSlide(index);
            restartSliderTimer();

        });

    });


    slider.addEventListener("mouseenter", function () {
        clearInterval(sliderTimer);
    });


    slider.addEventListener("mouseleave", function () {
        restartSliderTimer();
    });


    restartSliderTimer();

}


/* SMOOTH SCROLLING */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* SECTION REVEAL ANIMATIONS */

const revealSections = document.querySelectorAll(
    ".about, .services, .courses, .contact"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealSections.forEach(function (section) {

        section.classList.add("reveal");

        revealObserver.observe(section);

    });

} else {

    revealSections.forEach(function (section) {

        section.classList.add("visible");

    });

}
