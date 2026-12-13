
document.addEventListener("DOMContentLoaded", function () {

    // 1. GET HTML ELEMENTS

    var mobileMenu = document.getElementById("mobileMenu");
    var menuButton = document.querySelector(".menu-button");

    var sections = document.querySelectorAll(
        "#home, #about, #schools, #leadership, #contact-info"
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

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        if (updateHistory) {
            history.pushState(null, "", "#" + sectionName);
        }

        closeMenu();

        updateActiveLink(sectionName);

    }


    // 5. UPDATE ACTIVE NAVIGATION

    function updateActiveLink(sectionName) {

        document.querySelectorAll("[data-page]").forEach(function (link) {

            link.classList.toggle(
                "active",
                link.getAttribute("data-page") === sectionName
            );

        });

        document.querySelectorAll("a[href^='#']").forEach(function (link) {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + sectionName
            );

        });

    }


    // 6. HANDLE ALL NAVIGATION BUTTONS AND LINKS

    document.addEventListener("click", function (event) {

        var clickedElement = event.target.closest(
            "[data-page], a[href^='#']"
        );

        if (!clickedElement) return;

        var sectionName = clickedElement.getAttribute("data-page");

        if (!sectionName) {

            var href = clickedElement.getAttribute("href");

            sectionName = href.substring(1);

        }

        if (document.getElementById(sectionName)) {

            event.preventDefault();

            navigateToSection(sectionName, true);

        }

    });


    // 7. CLOSE MOBILE MENU WHEN CLICKING OUTSIDE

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

        var sectionName = location.hash.substring(1) || "home";

        navigateToSection(sectionName, false);

    });


    // 10. OPEN SECTION WHEN WEBSITE LOADS

    var initialSection = location.hash.substring(1) || "home";

    if (document.getElementById(initialSection)) {

        setTimeout(function () {

            navigateToSection(initialSection, false);

        }, 100);

    }


    // 11. UPDATE ACTIVE LINK WHILE SCROLLING

    window.addEventListener("scroll", function () {

        var currentSection = "home";

        sections.forEach(function (section) {

            if (section.getBoundingClientRect().top <= 150) {
                currentSection = section.id;
            }

        });

        updateActiveLink(currentSection);

    });

});
