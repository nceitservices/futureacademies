
// NAVIGATION

function showPage(sectionId) {

    var target = document.getElementById(sectionId);

    if (target) {

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

    closeMenu();

}


// MOBILE MENU

function toggleMenu() {

    var menu = document.getElementById("mobileMenu");
    var button = document.querySelector(".menu-button");

    if (menu.style.display === "block") {

        closeMenu();

    } else {

        menu.style.display = "block";

        button.setAttribute("aria-expanded", "true");

    }

}


// CLOSE MOBILE MENU

function closeMenu() {

    var menu = document.getElementById("mobileMenu");
    var button = document.querySelector(".menu-button");

    if (menu) {
        menu.style.display = "none";
    }

    if (button) {
        button.setAttribute("aria-expanded", "false");
    }

}


// CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function(event) {

    var menu = document.getElementById("mobileMenu");
    var button = document.querySelector(".menu-button");

    if (!menu || !button) {
        return;
    }

    if (
        menu.style.display === "block" &&
        !menu.contains(event.target) &&
        !button.contains(event.target)
    ) {

        closeMenu();

    }

});


// CLOSE MENU WITH ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeMenu();

    }

});
