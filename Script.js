
function showPage(pageName) {

    var target = document.getElementById(pageName);

    if (target) {
        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    closeMenu();
}


// Mobile menu

function toggleMenu() {

    var menu = document.getElementById("mobileMenu");

    if (menu.style.display === "block") {
        closeMenu();
    } else {
        menu.style.display = "block";
    }

}


// Close mobile menu

function closeMenu() {

    document.getElementById("mobileMenu").style.display = "none";

}
