
document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTS

    var mobileMenu = document.getElementById("mobileMenu");
    var menuButton = document.querySelector(".menu-button");


    // MOBILE MENU

    window.toggleMenu = function () {

        if (!mobileMenu) return;

        var isOpen = mobileMenu.classList.toggle("show");

        if (menuButton) {
            menuButton.setAttribute("aria-expanded", String(isOpen));
        }

    };


    window.closeMenu = function () {

        if (mobileMenu) {
            mobileMenu.classList.remove("show");
        }

        if (menuButton) {
            menuButton.setAttribute("aria-expanded", "false");
        }

    };


    // NAVIGATION

    function navigateToSection(sectionName) {

        var section = document.getElementById(sectionName);

        if (section) {

            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            // UPDATE URL
            history.pushState(null, "", "#" + sectionName);

            // CLOSE MOBILE MENU
            closeMenu();

            // UPDATE ACTIVE BUTTON
            updateActiveLink(sectionName);

        }

    }


    // ACTIVE NAVIGATION

    function updateActiveLink(sectionName) {

        // Values section uses the About navigation button
        if (sectionName === "values") {
            sectionName = "about";
        }

        document.querySelectorAll("[data-page]").forEach(function (button) {

            button.classList.toggle(
                "active",
                button.getAttribute("data-page") === sectionName
            );

        });

    }


    // ALL BUTTONS AND LINKS

    document.addEventListener("click", function (event) {

        var link = event.target.closest("[data-page], .logo-link");

        if (!link) {
            return;
        }

        event.preventDefault();

        var sectionName = link.getAttribute("data-page");

        // LOGO GOES TO HOME
        if (link.classList.contains("logo-link")) {
            sectionName = "home";
        }

        navigateToSection(sectionName);

    });


    // CLOSE MOBILE MENU WHEN CLICKING OUTSIDE

    document.addEventListener("click", function (event) {

        if (
            mobileMenu &&
            menuButton &&
            !mobileMenu.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {

            closeMenu();

        }

    });


    // BROWSER BACK AND FORWARD

    window.addEventListener("popstate", function () {

        var sectionName = location.hash.substring(1) || "home";

        var section = document.getElementById(sectionName);

        if (section) {

            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            updateActiveLink(sectionName);

        }

    });


    // OPEN SECTION WHEN WEBSITE LOADS

    var initialSection = location.hash.substring(1) || "home";

    var section = document.getElementById(initialSection);

    if (section) {

        setTimeout(function () {

            section.scrollIntoView({
                behavior: "auto",
                block: "start"
            });

            updateActiveLink(initialSection);

        }, 100);

    }


    // UPDATE ACTIVE BUTTON WHILE SCROLLING

    window.addEventListener("scroll", function () {

        var sections = document.querySelectorAll(
            "#home, #about, #values, #schools, #leadership, #contact-info"
        );

        var currentSection = "home";

        sections.forEach(function (section) {

            if (section.getBoundingClientRect().top <= 150) {

                currentSection = section.id;

            }

        });

        updateActiveLink(currentSection);

    }, { passive: true });


});
