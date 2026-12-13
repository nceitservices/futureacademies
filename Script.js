
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU

    var mobileMenu = document.getElementById("mobileMenu");


    window.toggleMenu = function () {
        mobileMenu.classList.toggle("show");
    };


    window.closeMenu = function () {
        mobileMenu.classList.remove("show");
    };


    // NAVIGATION

    function navigateToSection(sectionName) {

        var section = document.getElementById(sectionName);

        if (section) {

            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            // Update URL
            history.pushState(null, "", "#" + sectionName);

            // Close mobile menu
            closeMenu();

            // Update active button
            updateActiveLink(sectionName);
        }
    }


    // ACTIVE NAVIGATION

    function updateActiveLink(sectionName) {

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

        // Logo goes to Home
        if (link.classList.contains("logo-link")) {
            sectionName = "home";
        }

        navigateToSection(sectionName);

    });


    // CLOSE MOBILE MENU WHEN CLICKING OUTSIDE

    document.addEventListener("click", function (event) {

        var menuButton = document.querySelector(".menu-button");

        if (
            mobileMenu &&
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
                behavior: "smooth",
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

        // Values section uses the About navigation button
        if (currentSection === "values") {
            currentSection = "about";
        }

        updateActiveLink(currentSection);

    });

});
