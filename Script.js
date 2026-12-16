
/* Future Academies: Responsive Navigation */

/* WAIT FOR HTML TO LOAD */

document.addEventListener("DOMContentLoaded", function () {

    const mobileMenu = document.getElementById("mobileMenu");
    const menuButton = document.querySelector(".menu-button");

    const validSections = [
        "home",
        "schools",
        "about",
        "values",
        "leadership",
        "contact-info"
    ];


    /* MOBILE MENU OPEN / CLOSE */

    function setMenuOpen(open) {

        if (!mobileMenu || !menuButton) return;

        mobileMenu.classList.toggle("show", open);

        menuButton.setAttribute(
            "aria-expanded",
            String(open)
        );

        menuButton.setAttribute(
            "aria-label",
            open ? "Close navigation menu" : "Open navigation menu"
        );

        menuButton.textContent = open ? "×" : "☰";

    }


    /* ACTIVE NAVIGATION LINK */

    function updateActiveLink(sectionName) {

        const activeName =
            sectionName === "values" ? "about" : sectionName;

        document.querySelectorAll("[data-page]").forEach(function (item) {

            item.classList.toggle(
                "active",
                item.getAttribute("data-page") === activeName
            );

        });

    }


    /* NAVIGATION FUNCTION */

    function navigateToSection(sectionName, addHistory = true) {

        if (!validSections.includes(sectionName)) return;

        const section = document.getElementById(sectionName);

        if (!section) return;


        /* UPDATE URL */

        if (addHistory && location.hash !== "#" + sectionName) {

            history.pushState(
                { section: sectionName },
                "",
                "#" + sectionName
            );

        }


        /* SCROLL TO SECTION */

        section.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });


        /* CLOSE MOBILE MENU */

        setMenuOpen(false);


        /* UPDATE ACTIVE LINK */

        updateActiveLink(sectionName);

    }


    /* MOBILE MENU BUTTON */

    if (menuButton) {

        menuButton.addEventListener("click", function () {

            const isOpen = mobileMenu.classList.contains("show");

            setMenuOpen(!isOpen);

        });

    }


    /* ALL NAVIGATION LINKS */

    document.addEventListener("click", function (event) {

        const control = event.target.closest(
            "[data-page], .logo-link"
        );

        if (!control) return;


        /* DETERMINE SELECTED SECTION */

        const sectionName = control.classList.contains("logo-link")

            ? "home"

            : control.getAttribute("data-page");


        if (!sectionName) return;


        event.preventDefault();

        navigateToSection(sectionName, true);

    });


    /* CLOSE MENU WHEN CLICKING OUTSIDE */

    document.addEventListener("click", function (event) {

        if (!mobileMenu || !menuButton) return;

        if (

            mobileMenu.classList.contains("show") &&

            !mobileMenu.contains(event.target) &&

            !menuButton.contains(event.target)

        ) {

            setMenuOpen(false);

        }

    });


    /* CLOSE MENU USING ESCAPE KEY */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            setMenuOpen(false);

        }

    });


    /* BROWSER BACK AND FORWARD */

    window.addEventListener("popstate", function () {

        const sectionName = location.hash.slice(1) || "home";

        navigateToSection(sectionName, false);

    });


    /* INITIAL PAGE LOAD */

    function loadInitialSection() {

        const initialSection = location.hash.slice(1) || "home";

        if (

            validSections.includes(initialSection) &&

            document.getElementById(initialSection)

        ) {

            const section = document.getElementById(initialSection);

            section.scrollIntoView({

                behavior: "auto",

                block: "start"

            });

            updateActiveLink(initialSection);

        } else {

            updateActiveLink("home");

        }

    }

    loadInitialSection();


    /* CLOSE MOBILE MENU WHEN SCREEN BECOMES DESKTOP */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 850) {

            setMenuOpen(false);

        }

    });


    /* UPDATE ACTIVE NAVIGATION WHILE SCROLLING */

    let ticking = false;

    window.addEventListener("scroll", function () {

        if (ticking) return;

        ticking = true;

        window.requestAnimationFrame(function () {

            let currentSection = "home";

            document.querySelectorAll("main section[id]").forEach(

                function (section) {

                    if (section.getBoundingClientRect().top <= 150) {

                        currentSection = section.id;

                    }

                }

            );

            updateActiveLink(currentSection);

            ticking = false;

        });

    }, { passive: true });


});
