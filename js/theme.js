const btn = document.getElementById("theme-toggle");
const theme = document.getElementById("theme-link");

btn.addEventListener("click", function() {
    // Проверяем, какой сейчас файл подключен
    if (theme.getAttribute("href") == "css/main-dark.css") {
        theme.setAttribute("href", "css/main-light.css");
    } else {
        theme.setAttribute("href", "css/main-dark.css");
    }
});