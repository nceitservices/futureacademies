// Scroll to the selected section

        function showPage(pageName) {

            var target = document.getElementById(pageName);

            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }

            closeMenu();
        }


        // Open and close the mobile menu

        function toggleMenu() {

            var menu = document.getElementById("mobileMenu");

            if (menu.style.display == "block") {
                menu.style.display = "none";
            } else {
                menu.style.display = "block";
            }

        }


        // Close the mobile menu

        function closeMenu() {

            document.getElementById("mobileMenu").style.display = "none";

        }
