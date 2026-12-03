
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});

const searchToggle = document.getElementById("searchToggle");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

searchToggle.addEventListener("click", function () {
    searchBox.classList.toggle("active");

    if (searchBox.classList.contains("active")) {
        searchInput.focus();
    }
});

function searchNews() {
    const keyword = searchInput.value.toLowerCase().trim();
    const newsCards = document.querySelectorAll(
        ".news-card, .side-news-card"
    );

    newsCards.forEach(function (card) {
        const content = card.textContent.toLowerCase();

        if (content.includes(keyword)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}

searchButton.addEventListener("click", searchNews);

searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchNews();
    }
});

const menuToggle = document.getElementById("menuToggle");
const menuPanel = document.getElementById("menuPanel");

menuToggle.addEventListener("click", function () {
    menuPanel.classList.toggle("active");

    if (menuPanel.classList.contains("active")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }
});

const menuLinks = menuPanel.querySelectorAll("a");

menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        menuPanel.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


let fontScale = 1;

const fontIncrease = document.getElementById("fontIncrease");
const fontDecrease = document.getElementById("fontDecrease");

fontIncrease.addEventListener("click", function () {
    if (fontScale < 1.3) {
        fontScale += 0.1;
        document.documentElement.style.setProperty("--font-scale", fontScale);
    }
});

fontDecrease.addEventListener("click", function () {
    if (fontScale > 0.8) {
        fontScale -= 0.1;
        document.documentElement.style.setProperty("--font-scale", fontScale);
    }
});
