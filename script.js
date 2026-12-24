function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
}

function toggleDarkMode() {
    const isDarkMode = document.body.classList.toggle("dark-mode");

    document.querySelectorAll("img[data-dark-src]").forEach((image) => {
        image.src = isDarkMode ? image.dataset.darkSrc : image.dataset.lightSrc;
    });

    document.querySelectorAll(".theme-toggle").forEach((button) => {
        button.setAttribute("aria-pressed", isDarkMode);
        button.setAttribute("aria-label", isDarkMode ? "Switch to light mode" : "Switch to dark mode");
        const icon = button.querySelector("img");
        icon.src = isDarkMode ? icon.dataset.darkIcon : icon.dataset.lightIcon;
    });
}