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
            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        }
    };

    window.closeMenu = function () {
        if (mobileMenu) {
            mobileMenu.classList.remove("show");
        }

        if (menuButton) {
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
        }
    };

    // ACTIVE NAVIGATION
    function updateActiveLink(sectionName) {
        document.querySelectorAll("[data-page]").forEach(function (link) {
            var isActive = link.getAttribute("data-page") === sectionName;
            link.classList.toggle("active", isActive);

            if (link.matches("a")) {
                if (isActive) {
                    link.setAttribute("aria-current", "page");
                } else {
                    link.removeAttribute("aria-current");
                }
            }
        });
    }

    // NAVIGATION
    function navigateToSection(sectionName, updateHistory) {
        if (!sectionName) return;

        var section = document.getElementById(sectionName);

        if (!section) return;

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        if (updateHistory !== false) {
            history.pushState(null, "", "#" + sectionName);
        }

        closeMenu();

        // Values is part of About, so keep About highlighted.
        updateActiveLink(sectionName === "values" ? "about" : sectionName);
    }

    // ALL NAVIGATION LINKS AND BUTTONS
    document.addEventListener("click", function (event) {
        var target = event.target;

        if (!target || typeof target.closest !== "function") return;

        var link = target.closest("[data-page], .logo-link");

        if (!link) return;

        event.preventDefault();

        var sectionName = link.classList.contains("logo-link")
            ? "home"
            : link.getAttribute("data-page");

        navigateToSection(sectionName, true);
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
        var sectionName = window.location.hash.substring(1) || "home";
        navigateToSection(sectionName, false);
    });

    // OPEN THE CORRECT SECTION WHEN THE WEBSITE LOADS
    var initialSection = window.location.hash.substring(1) || "home";

    window.setTimeout(function () {
        var section = document.getElementById(initialSection);

        if (section) {
            section.scrollIntoView({
                behavior: "auto",
                block: "start"
            });

            updateActiveLink(
                initialSection === "values" ? "about" : initialSection
            );
        } else {
            updateActiveLink("home");
        }
    }, 100);

    // UPDATE ACTIVE NAVIGATION WHILE SCROLLING
    var sectionIds = [
        "home",
        "about",
        "values",
        "schools",
        "leadership",
        "contact-info"
    ];

    window.addEventListener("scroll", function () {
        var currentSection = "home";

        sectionIds.forEach(function (sectionId) {
            var section = document.getElementById(sectionId);

            if (section && section.getBoundingClientRect().top <= 150) {
                currentSection = sectionId;
            }
        });

        updateActiveLink(
            currentSection === "values" ? "about" : currentSection
        );
    }, { passive: true });

});
