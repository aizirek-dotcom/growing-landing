import { readString, writeJSON } from "./storage.js";

const DRAFT_KEY = "draft";
const nameRe = /^[\p{L}]+(?:[ '’-][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function formatPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, "");
    if (digits.startsWith("996")) digits = digits.slice(3);
    if (digits.startsWith("0")) digits = digits.slice(1);
    digits = digits.slice(0, 9);

    if (digits === "") return "";

    let result = `+996 (${digits.slice(0, 3)}`;
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

function clearResult(input, error) {
    error.textContent = "";
    input.classList.remove("invalid", "valid");
    input.removeAttribute("aria-invalid");
}

function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve("Заявка принята! Мы свяжемся с вами в ближайшее время.");
            } else {
                reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
            }
        }, 1500);
    });
}

let controls = null;

function updateMessageCounter() {
    if (controls?.messageCount && controls?.messageInput) {
        controls.messageCount.textContent = String(controls.messageInput.value.length);
    }
}

function saveDraft() {
    if (!controls) return;
    writeJSON(DRAFT_KEY, {
        name: controls.nameInput.value,
        email: controls.emailInput.value,
        phone: controls.phoneInput.value,
        service: controls.serviceSelect.value,
        message: controls.messageInput.value,
        agree: controls.agreeInput.checked
    });
}

function loadDraft() {
    if (!controls) return;
    const raw = readString(DRAFT_KEY, "");
    if (!raw) {
        updateMessageCounter();
        return;
    }

    try {
        const saved = JSON.parse(raw);
        if (saved && typeof saved === "object") {
            if (typeof saved.name === "string") controls.nameInput.value = saved.name;
            if (typeof saved.email === "string") controls.emailInput.value = saved.email;
            if (typeof saved.phone === "string") controls.phoneInput.value = formatPhone(saved.phone);
            if (typeof saved.service === "string") controls.serviceSelect.value = saved.service;
            if (typeof saved.message === "string") controls.messageInput.value = saved.message;
            if (typeof saved.agree === "boolean") controls.agreeInput.checked = saved.agree;
        }
    } catch {
        controls.messageInput.value = raw;
    }

    updateMessageCounter();
}

export function orderService(serviceValue) {
    if (!controls) return;
    controls.serviceSelect.value = serviceValue;
    if (controls.serviceSelect.value !== serviceValue) return;

    const serviceName = controls.serviceSelect.options[controls.serviceSelect.selectedIndex].text;
    controls.messageInput.value = `Здравствуйте! Хочу заказать: ${serviceName}.`;
    updateMessageCounter();
    saveDraft();

    clearResult(controls.serviceSelect, controls.serviceError);
    clearResult(controls.messageInput, controls.messageError);

    controls.contactForm.scrollIntoView({ behavior: "smooth", block: "start" });
    controls.nameInput.focus({ preventScroll: true });
}

export function initForm() {
    const contactForm = document.querySelector("#contact-form");
    if (!contactForm) return;

    controls = {
        contactForm,
        nameInput: document.querySelector("#contact-name"),
        nameError: document.querySelector("#name-error"),
        emailInput: document.querySelector("#contact-email"),
        emailError: document.querySelector("#email-error"),
        phoneInput: document.querySelector("#contact-phone"),
        phoneError: document.querySelector("#phone-error"),
        serviceSelect: document.querySelector("#contact-service"),
        serviceError: document.querySelector("#service-error"),
        messageInput: document.querySelector("#contact-message"),
        messageError: document.querySelector("#message-error"),
        messageCount: document.querySelector("#message-count"),
        agreeInput: document.querySelector("#contact-agree"),
        agreeError: document.querySelector("#agree-error"),
        formFeedback: document.querySelector("#form-feedback"),
        formStatus: document.querySelector("#form-status"),
        statusText: document.querySelector("#status-text"),
        sendBtn: document.querySelector("#send-btn")
    };

    const statusSpinner = controls.formStatus?.querySelector(".spinner") ?? null;

    function setState(type, message = "") {
        if (!controls.formStatus || !controls.statusText || !controls.sendBtn) return;
        controls.formStatus.classList.remove("loading", "success", "error");
        controls.formStatus.classList.add(type);
        controls.formStatus.hidden = false;
        if (statusSpinner) {
            statusSpinner.hidden = type !== "loading";
        }
        controls.statusText.textContent = message;
        controls.sendBtn.disabled = type === "loading";
    }

    function validateName() {
        const value = controls.nameInput.value.trim();
        let message = "";
        if (value === "") message = "Введите имя";
        else if (value.length < 2 || value.length > 50) message = "Имя должно содержать от 2 до 50 символов";
        else if (!nameRe.test(value)) message = "Имя может содержать только буквы, пробел и дефис";
        return showResult(controls.nameInput, controls.nameError, message);
    }

    function validateEmail() {
        const value = controls.emailInput.value.trim();
        let message = "";
        if (value === "") message = "Введите email";
        else if (!emailRe.test(value)) message = "Введите корректный email";
        return showResult(controls.emailInput, controls.emailError, message);
    }

    function validatePhone() {
        const raw = controls.phoneInput.value.trim();
        const phone = raw.replace(/[\s()-]/g, "");
        let message = "";
        if (raw === "") message = "Введите номер телефона";
        else if (!phoneRe.test(phone)) message = "Введите номер в формате +996 и 9 цифр";
        return showResult(controls.phoneInput, controls.phoneError, message);
    }

    function validateService() {
        const message = controls.serviceSelect.value === "" ? "Выберите услугу" : "";
        return showResult(controls.serviceSelect, controls.serviceError, message);
    }

    function validateMessage() {
        const length = controls.messageInput.value.trim().length;
        let message = "";
        if (length < 10) message = "Сообщение должно содержать минимум 10 символов";
        else if (length > 500) message = "Сообщение не должно превышать 500 символов";
        return showResult(controls.messageInput, controls.messageError, message);
    }

    function validateAgreement() {
        const message = controls.agreeInput.checked ? "" : "Необходимо согласие";
        return showResult(controls.agreeInput, controls.agreeError, message);
    }

    controls.phoneInput.addEventListener("input", () => {
        controls.phoneInput.value = formatPhone(controls.phoneInput.value);
    });

    loadDraft();

    contactForm.addEventListener("input", () => {
        updateMessageCounter();
        saveDraft();
        controls.formFeedback.textContent = "";
        controls.formFeedback.className = "form-feedback";
    });

    contactForm.addEventListener("change", saveDraft);

    let sending = false;
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (sending) return;

        const checks = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateService(),
            validateMessage(),
            validateAgreement()
        ];

        if (!checks.every(Boolean)) {
            controls.formFeedback.textContent = "Исправьте ошибки в форме.";
            controls.formFeedback.className = "form-feedback error";
            const firstInvalid = contactForm.querySelector(".invalid");
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        const data = Object.fromEntries(new FormData(contactForm));
        sending = true;
        setState("loading", "Отправляем заявку...");

        try {
            const result = await sendForm(Math.random() > 0.3);
            saveDraft();
            updateMessageCounter();
            setState("success", `${result} (${data.name})`);
        } catch (err) {
            setState("error", err.message);
        } finally {
            sending = false;
            if (controls.sendBtn) controls.sendBtn.disabled = false;
        }
    });
}
