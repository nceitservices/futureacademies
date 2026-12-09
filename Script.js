// GET ALL PAGE ELEMENTS

var pages = document.querySelectorAll(".page");

var navigationButtons = document.querySelectorAll("[data-page]");

var mobileMenu = document.getElementById("mobileMenu"); 

var menuButton = document.querySelector(".menu-button");


// SHOW SELECTED PAGE

function showPage(pageId, updateHistory = true) {

    var selectedPage = document.getElementById(pageId);

    // CHECK IF PAGE EXISTS

    if (!selectedPage || !selectedPage.classList.contains("page")) {
        return;
    }

    // HIDE ALL PAGES

    pages.forEach(function(page) {

        page.classList.remove("active");

    });


    // SHOW SELECTED PAGE

    selectedPage.classList.add("active");


    // UPDATE ACTIVE NAVIGATION BUTTON

    navigationButtons.forEach(function(button) {

        if (button.dataset.page === pageId) {

            button.classList.add("active");

        } else {

            button.classList.remove("active");

        }

    });


    // UPDATE BROWSER URL

    if (updateHistory) {

        history.pushState(
            { page: pageId },
            "",
            "#" + pageId
        );

    }


    // CLOSE MOBILE MENU

    closeMenu();


    // SCROLL TO TOP

    window.scrollTo({
        top: 0,
        behavior: "smooth"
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


// MOBILE MENU OPEN AND CLOSE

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


// CLICK OUTSIDE TO CLOSE MENU

document.addEventListener("click", function(event) {

    if (
        mobileMenu.classList.contains("show") &&
        !mobileMenu.contains(event.target) &&
        !menuButton.contains(event.target)
    ) {

        closeMenu();

    }

});


// CLOSE MENU USING ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeMenu();

    }

});


// BROWSER BACK AND FORWARD BUTTONS

window.addEventListener("popstate", function() {

    var pageId = window.location.hash.substring(1);

    if (pageId) {

        showPage(pageId, false);

    } else {

        showPage("home", false);

    }

});


// LOAD CORRECT PAGE WHEN WEBSITE OPENS

window.addEventListener("DOMContentLoaded", function() {

    var pageId = window.location.hash.substring(1);

    if (document.getElementById(pageId)?.classList.contains("page")) {

        showPage(pageId, false);

    } else {

        showPage("home", false);

    }

});
navigation buttns and header qouckifix isuue
