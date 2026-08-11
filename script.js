/* =========================
   SELECT ELEMENTS
========================= */

const $ = (selector) =>
    document.querySelector(selector);

const $$ = (selector) =>
    document.querySelectorAll(selector);


const navbar =
    $("#navbar");

const progress =
    $("#progressBar");

const menuToggle =
    $("#menuToggle");

const navMenu =
    $("#navMenu");

const themeToggle =
    $("#themeToggle");


/* =========================
   MOBILE NAVIGATION
========================= */

menuToggle.addEventListener(
    "click",
    () => {

        const open =
            navMenu.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            open
        );

        menuToggle.innerHTML =
            open
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
    }
);


$$(".nav-link").forEach(
    (link) => {

        link.addEventListener(
            "click",
            () => {

                navMenu.classList.remove(
                    "open"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';

            }
        );

    }
);


/* =========================
   DARK / LIGHT MODE
========================= */

const savedTheme =
    localStorage.getItem("mn-theme");


if (savedTheme === "light") {

    document.body.classList.add(
        "light"
    );

}


function updateThemeIcon() {

    themeToggle.innerHTML =
        document.body.classList.contains("light")
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';

}


updateThemeIcon();


themeToggle.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light"
        );

        const isLight =
            document.body.classList.contains(
                "light"
            );

        localStorage.setItem(
            "mn-theme",
            isLight
                ? "light"
                : "dark"
        );

        updateThemeIcon();

    }
);


/* =========================
   SCROLL PROGRESS
========================= */

function onScroll() {

    const scrollTop =
        window.scrollY;

    const documentHeight =
        document.documentElement
            .scrollHeight -
        window.innerHeight;


    const percentage =
        documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;


    progress.style.width =
        percentage + "%";


    navbar.classList.toggle(
        "scrolled",
        scrollTop > 30
    );

}


window.addEventListener(
    "scroll",
    onScroll,
    {
        passive: true
    }
);


onScroll();


/* =========================
   ACTIVE SECTION
========================= */

const sections =
    $$("section[id]");

const links =
    $$(".nav-link");


const sectionObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(
                (entry) => {

                    if (entry.isIntersecting) {

                        links.forEach(
                            (link) => {

                                link.classList.toggle(

                                    "active",

                                    link.getAttribute(
                                        "href"
                                    ) ===
                                    "#" +
                                    entry.target.id

                                );

                            }
                        );

                    }

                }
            );

        },

        {
            rootMargin:
                "-35% 0px -55% 0px"
        }

    );


sections.forEach(
    (section) => {

        sectionObserver.observe(
            section
        );

    }
);


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },

        {
            threshold: 0.12
        }

    );


$$(".reveal").forEach(
    (element) => {

        revealObserver.observe(
            element
        );

    }
);


/* =========================
   HERO TYPING EFFECT
========================= */

const words = [

    "digital products",

    "web applications",

    "clean interfaces",

    "useful solutions"

];


let wordIndex = 0;

let characterIndex = 0;

let deleting = false;


const typedText =
    $("#typedText");


function typeText() {

    const currentWord =
        words[wordIndex];


    if (deleting) {

        typedText.textContent =
            currentWord.slice(
                0,
                characterIndex--
            );

    } else {

        typedText.textContent =
            currentWord.slice(
                0,
                characterIndex++
            );

    }


    /* Finished typing */

    if (
        !deleting &&
        characterIndex >
        currentWord.length
    ) {

        deleting = true;

        setTimeout(
            typeText,
            1200
        );

        return;
    }


    /* Finished deleting */

    if (
        deleting &&
        characterIndex < 0
    ) {

        deleting = false;

        wordIndex =
            (wordIndex + 1) %
            words.length;

        characterIndex = 0;

    }


    setTimeout(
        typeText,

        deleting
            ? 45
            : 85
    );

}


typeText();


/* =========================
   CURSOR GLOW
========================= */

const glow =
    $("#cursorGlow");


window.addEventListener(
    "pointermove",
    (event) => {

        glow.style.left =
            event.clientX + "px";

        glow.style.top =
            event.clientY + "px";

    },
    {
        passive: true
    }
);


/* =========================
   CONTACT FORM
========================= */

$("#contactForm").addEventListener(
    "submit",
    (event) => {

        event.preventDefault();


        const formData =
            new FormData(
                event.currentTarget
            );


        const name =
            formData.get("name");

        const email =
            formData.get("email");

        const subject =
            formData.get("subject");

        const message =
            formData.get("message");


        const emailSubject =
            encodeURIComponent(
                subject
            );


        const emailBody =
            encodeURIComponent(

                `Name: ${name}
Email: ${email}

${message}`

            );


        window.location.href =
            `mailto:mohomadnasil7@gmail.com?subject=${emailSubject}&body=${emailBody}`;


        $("#formNote").textContent =
            "Your email app should open with the message ready to send.";

    }
);


/* =========================
   CURRENT YEAR
========================= */

$("#year").textContent =
    new Date().getFullYear();