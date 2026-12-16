/* Future Academies: reliable section navigation and mobile menu */
document.addEventListener("DOMContentLoaded", function () {
    const mobileMenu = document.getElementById("mobileMenu");
    const menuButton = document.querySelector(".menu-button");
    const validSections = ["home", "schools", "about", "values", "leadership", "contact-info"];

    function setMenuOpen(open) {
        if (!mobileMenu || !menuButton) return;
        mobileMenu.classList.toggle("show", open);
        menuButton.setAttribute("aria-expanded", String(open));
        menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
        menuButton.textContent = open ? "×" : "☰";
    }

    function updateActiveLink(sectionName) {
        const activeName = sectionName === "values" ? "about" : sectionName;
        document.querySelectorAll("[data-page]").forEach(function (item) {
            item.classList.toggle("active", item.getAttribute("data-page") === activeName);
        });
    }

    function navigateToSection(sectionName, addHistory) {
        if (!validSections.includes(sectionName)) return;
        const section = document.getElementById(sectionName);
        if (!section) return;

        if (addHistory && location.hash !== "#" + sectionName) {
            history.pushState({ section: sectionName }, "", "#" + sectionName);
        }
        section.scrollIntoView({ behavior: "smooth", block: "start" });
        setMenuOpen(false);
        updateActiveLink(sectionName);
    }

    if (menuButton && mobileMenu) {
        menuButton.addEventListener("click", function () {
            setMenuOpen(!mobileMenu.classList.contains("show"));
        });
    }

    // Works with header links, mobile links, footer links and hero buttons.
    document.addEventListener("click", function (event) {
        const control = event.target.closest("[data-page], .logo-link");
        if (!control) return;

        const sectionName = control.classList.contains("logo-link")
            ? "home"
            : control.getAttribute("data-page");
        if (!sectionName) return;

        event.preventDefault();
        navigateToSection(sectionName, true);
    });

    // Close the mobile menu after clicking outside it or pressing Escape.
    document.addEventListener("click", function (event) {
        if (mobileMenu && menuButton && mobileMenu.classList.contains("show") &&
            !mobileMenu.contains(event.target) && !menuButton.contains(event.target)) {
            setMenuOpen(false);
        }
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") setMenuOpen(false);
    });

    // Browser Back/Forward support.
    window.addEventListener("popstate", function () {
        const sectionName = location.hash.slice(1) || "home";
        navigateToSection(sectionName, false);
    });

    // Open the section in the URL on initial load.
    const initialSection = location.hash.slice(1) || "home";
    if (validSections.includes(initialSection) && document.getElementById(initialSection)) {
        window.setTimeout(function () {
            document.getElementById(initialSection).scrollIntoView({ behavior: "auto", block: "start" });
            updateActiveLink(initialSection);
        }, 80);
    } else {
        updateActiveLink("home");
    }

    // Close the mobile menu if the viewport returns to desktop width.
    window.addEventListener("resize", function () {
        if (window.innerWidth > 850) setMenuOpen(false);
    });

    // Update the active navigation item while scrolling.
    let ticking = false;
    window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
            let currentSection = "home";
            document.querySelectorAll("main section[id]").forEach(function (section) {
                if (section.getBoundingClientRect().top <= 150) currentSection = section.id;
            });
            updateActiveLink(currentSection);
            ticking = false;
        });
    }, { passive: true });
});
