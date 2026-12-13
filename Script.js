
// 1. GET HTML ELEMENTS

var buttons = document.querySelectorAll("[data-page]");
var mobileMenu = document.getElementById("mobileMenu");
var menuButton = document.querySelector(".menu-button");


// 2. NAVIGATION FUNCTION

function showSection(sectionName) {

    var section = document.getElementById(sectionName);

    if (!section) {
        console.error("Section not found:", sectionName);
        return;
    }

    // Scroll to selected section

    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    // Update URL without creating duplicate history entries

    if (window.location.hash !== "#" + sectionName) {
        history.pushState(null, "", "#" + sectionName);
    }

    // Close mobile menu

    closeMenu();

    // Highlight selected navigation button

    buttons.forEach(function(button) {

        if (button.getAttribute("data-page") === sectionName) {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }

    });

}


// 3. NAVIGATION BUTTON CLICK EVENTS

buttons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        var sectionName = this.getAttribute("data-page");

        showSection(sectionName);

    });

});


// 4. OPEN MOBILE MENU

function toggleMenu() {

    if (mobileMenu) {
        mobileMenu.classList.toggle("show");
    }

}


// 5. CLOSE MOBILE MENU

function closeMenu() {

    if (mobileMenu) {
        mobileMenu.classList.remove("show");
    }

}


// 6. CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function(event) {

    if (!mobileMenu || !menuButton) return;

    if (
        !mobileMenu.contains(event.target) &&
        !menuButton.contains(event.target)
    ) {

        closeMenu();

    }

});


// 7. CLOSE MENU USING ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// 8. BROWSER BACK AND FORWARD BUTTONS

window.addEventListener("popstate", function() {

    var sectionName = window.location.hash.substring(1) || "home";

    var section = document.getElementById(sectionName);

    if (section) {

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        buttons.forEach(function(button) {

            button.classList.toggle(
                "active",
                button.getAttribute("data-page") === sectionName
            );

        });

    }

});


// 9. OPEN SECTION WHEN WEBSITE LOADS

window.addEventListener("load", function() {

    var sectionName = window.location.hash.substring(1) || "home";

    var section = document.getElementById(sectionName);

    if (section) {

        section.scrollIntoView({
            behavior: "instant",
            block: "start"
        });

    }

});

