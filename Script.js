
// GET ELEMENTS

var navigationButtons = document.querySelectorAll("[data-page]");
var mobileMenu = document.getElementById("mobileMenu");
var menuButton = document.querySelector(".menu-button");


// SHOW SECTION

function showPage(pageId, updateHistory = true) {

    var selectedSection = document.getElementById(pageId);

    // CHECK SECTION

    if (!selectedSection) {
        return;
    }

    // CLOSE MOBILE MENU

    closeMenu();

    // UPDATE ACTIVE NAVIGATION

    navigationButtons.forEach(function(button) {

        button.classList.toggle(
            "active",
            button.dataset.page === pageId
        );

    });

    // UPDATE URL

    if (updateHistory && window.location.hash !== "#" + pageId) {

        history.pushState(
            { page: pageId },
            "",
            "#" + pageId
        );

    }

    // SCROLL TO SECTION

    selectedSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// NAVIGATION BUTTONS

navigationButtons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        var pageId = button.dataset.page;

        showPage(pageId);

    });

});


// OPEN MOBILE MENU

function toggleMenu() {

    var isOpen = mobileMenu.classList.toggle("show");

    menuButton.setAttribute(
        "aria-expanded",
        isOpen ? "true" : "false"
    );

}


// CLOSE MOBILE MENU

function closeMenu() {

    mobileMenu.classList.remove("show");

    menuButton.setAttribute("aria-expanded", "false");

}


// CLICK OUTSIDE TO CLOSE

document.addEventListener("click", function(event) {

    if (
        mobileMenu.classList.contains("show") &&
        !mobileMenu.contains(event.target) &&
        !menuButton.contains(event.target)
    ) {

        closeMenu();

    }

});


// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeMenu();

    }

});


// BROWSER BACK AND FORWARD

window.addEventListener("popstate", function() {

    var pageId = window.location.hash.substring(1);

    if (document.getElementById(pageId)) {

        showPage(pageId, false);

    } else {

        showPage("home", false);

    }

});


// LOAD WEBSITE

document.addEventListener("DOMContentLoaded", function() {

    var pageId = window.location.hash.substring(1);

    if (document.getElementById(pageId)) {

        showPage(pageId, false);

    } else {

        window.scrollTo(0, 0);

    }

});
