document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");
    const dropdown = document.querySelector(".dropdown");
    const dropdownBtn = document.querySelector(".dropdown-btn");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", function () {
            const terbuka = navMenu.classList.toggle("active");
            hamburger.classList.toggle("active", terbuka);
        });
    }

    if (dropdown && dropdownBtn) {
        dropdownBtn.addEventListener("click", function (event) {
            if (window.innerWidth <= 768) {
                event.preventDefault();
                dropdown.classList.toggle("open");
            }
        });
    }

    document.addEventListener("click", function (event) {
        if (
            navMenu &&
            hamburger &&
            !navMenu.contains(event.target) &&
            !hamburger.contains(event.target)
        ) {
            navMenu.classList.remove("active");
            hamburger.classList.remove("active");
            dropdown?.classList.remove("open");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            navMenu?.classList.remove("active");
            hamburger?.classList.remove("active");
            dropdown?.classList.remove("open");
        }
    });
});