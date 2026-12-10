
// 1. GET HTML ELEMENTS

var buttons = document.querySelectorAll("[data-page]");

var mobileMenu = document.getElementById("mobileMenu");


// 2. NAVIGATION FUNCTION

function showSection(sectionName) {

    // Find the selected section

    var section = document.getElementById(sectionName);

    // Check if the section exists

    if (section) {

        // Scroll to the selected section

        section.scrollIntoView({
            behavior: "smooth"
        });

        // Change the URL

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


// 3. ADD CLICK EVENT TO NAVIGATION BUTTONS

buttons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        // Stop the default link action

        event.preventDefault();

        // Get section name

        var sectionName = button.getAttribute("data-page");

        // Open selected section

        showSection(sectionName);

    });

});


// 4. OPEN MOBILE MENU

function toggleMenu() {

    mobileMenu.classList.toggle("show");

}


// 5. CLOSE MOBILE MENU

function closeMenu() {

    mobileMenu.classList.remove("show");

}


// 6. CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function(event) {

    var menuButton = document.querySelector(".menu-button");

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

    var sectionName = window.location.hash.substring(1);

    if (sectionName === "") {

        sectionName = "home";

    }

    // Find and open the section

    var section = document.getElementById(sectionName);

    if (section) {

        section.scrollIntoView({
            behavior: "smooth"
        });

    }

});


// 9. OPEN SECTION WHEN WEBSITE LOADS

window.addEventListener("load", function() {

    var sectionName = window.location.hash.substring(1);

    if (sectionName === "") {

        sectionName = "home";

    }

    var section = document.getElementById(sectionName);

    if (section) {

        section.scrollIntoView();

    }

});
