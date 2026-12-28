export function readJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (raw === null) return fallback;
        return JSON.parse(raw);
    } catch {
        return fallback;
    }
}

export function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

export function readString(key, fallback = "") {
    return localStorage.getItem(key) ?? fallback;
}

export function writeString(key, value) {
    localStorage.setItem(key, value);
}

export function incrementSessionVisits() {
    const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
    sessionStorage.setItem("visits", String(visits));
    const el = document.getElementById("session-visits");
    if (el) {
        el.textContent = String(visits);
    }
    return visits;
}
