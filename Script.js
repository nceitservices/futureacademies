
document.addEventListener("DOMContentLoaded", function () {

    // 1. GET HTML ELEMENTS

    var mobileMenu = document.getElementById("mobileMenu");
    var menuButton = document.querySelector(".menu-button");

    var navigationLinks = document.querySelectorAll(
        'nav a, #mobileMenu a, footer a, .hero-buttons a'
    );


    // 2. MOBILE MENU FUNCTION

    window.toggleMenu = function () {

        if (mobileMenu) {
            mobileMenu.classList.toggle("show");
        }

    };


    // 3. CLOSE MOBILE MENU

    window.closeMenu = function () {

        if (mobileMenu) {
            mobileMenu.classList.remove("show");
        }

    };


    // 4. NAVIGATION FUNCTION

    function navigateToSection(sectionName, updateHistory) {

        var section = document.getElementById(sectionName);

        if (!section) {
            console.error("Section not found:", sectionName);
            return;
        }

        // Smooth scroll to selected section

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        // Update URL

        if (updateHistory && window.location.hash !== "#" + sectionName) {
            history.pushState(null, "", "#" + sectionName);
        }

        // Close mobile menu

        closeMenu();

        // Highlight active navigation link

        updateActiveLink(sectionName);

    }


    // 5. UPDATE ACTIVE NAVIGATION LINK

    function updateActiveLink(sectionName) {

        navigationLinks.forEach(function (link) {

            var linkSection = link.getAttribute("href");

            if (linkSection === "#" + sectionName) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }

        });

    }


    // 6. NAVIGATION LINK CLICK EVENTS

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            var target = this.getAttribute("href");

            // Only handle internal section links

            if (target && target.startsWith("#")) {

                var sectionName = target.substring(1);

                if (document.getElementById(sectionName)) {

                    event.preventDefault();

                    navigateToSection(sectionName, true);

                }

            }

        });

    });


    // 7. CLOSE MENU WHEN CLICKING OUTSIDE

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


    // 8. CLOSE MENU USING ESCAPE KEY

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // 9. BROWSER BACK AND FORWARD BUTTONS

    window.addEventListener("popstate", function () {

        var sectionName = window.location.hash.substring(1) || "home";

        navigateToSection(sectionName, false);

    });


    // 10. OPEN SECTION WHEN WEBSITE LOADS

    var initialSection = window.location.hash.substring(1) || "home";

    if (document.getElementById(initialSection)) {

        setTimeout(function () {

            navigateToSection(initialSection, false);

        }, 100);

    }


    // 11. UPDATE ACTIVE LINK WHILE SCROLLING

    var sections = document.querySelectorAll(
        "#home, #schools, #leadership, #contact-info"
    );

    window.addEventListener("scroll", function () {

        var currentSection = "home";

        sections.forEach(function (section) {

            var sectionTop = section.getBoundingClientRect().top;

            if (sectionTop <= 150) {
                currentSection = section.id;
            }

        });

        updateActiveLink(currentSection);

    });

});
