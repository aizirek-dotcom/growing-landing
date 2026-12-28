import { readString, writeString } from "./storage.js";

function applyTheme(dark, themeBtn) {
    document.body.classList.toggle("dark", dark);
    if (themeBtn) {
        themeBtn.textContent = dark ? "☀" : "☾";
        themeBtn.setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
        themeBtn.setAttribute("aria-pressed", String(dark));
    }
}

export function initTheme() {
    const themeBtn = document.querySelector(".theme-toggle");
    applyTheme(readString("theme") === "dark", themeBtn);

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const dark = !document.body.classList.contains("dark");
            applyTheme(dark, themeBtn);
            writeString("theme", dark ? "dark" : "light");
        });
    }
}
