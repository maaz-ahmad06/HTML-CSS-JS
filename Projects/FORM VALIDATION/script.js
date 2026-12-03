const nameError = document.getElementById("name-error");
const phoneError = document.getElementById("phone-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const submitError = document.getElementById("submit-error");

const nameGroup = document.getElementById("name-group");
const phoneGroup = document.getElementById("phone-group");
const emailGroup = document.getElementById("email-group");
const messageGroup = document.getElementById("message-group");

const nameStatus = document.getElementById("name-status");
const phoneStatus = document.getElementById("phone-status");
const emailStatus = document.getElementById("email-status");
const messageStatus = document.getElementById("message-status");

let submitBannerTimer = null;

/**
 * Updates visual validation state, status icon, and error message for a field.
 */
function setFieldState(group, errorEl, statusEl, isValid, message) {
    group.classList.toggle("valid", isValid);
    group.classList.toggle("invalid", !isValid);
    errorEl.textContent = isValid ? "" : message;
    statusEl.innerHTML = isValid
        ? '<i class="fa-solid fa-circle-check"></i>'
        : '<i class="fa-solid fa-circle-exclamation"></i>';
    return isValid;
}

function validateName() {
    const name = document.getElementById("contact-name").value.trim();

    if (name.length === 0) {
        return setFieldState(nameGroup, nameError, nameStatus, false, "Name is required");
    }
    if (!/^[A-Za-z]+(?:\s+[A-Za-z]+)+$/.test(name)) {
        return setFieldState(nameGroup, nameError, nameStatus, false, "Enter your full name (first & last)");
    }
    return setFieldState(nameGroup, nameError, nameStatus, true, "");
}

function validatePhone() {
    const rawPhone = document.getElementById("contact-phone").value.trim();
    const digitsOnly = rawPhone.replace(/[\s-]+/g, "");

    if (digitsOnly.length === 0) {
        return setFieldState(phoneGroup, phoneError, phoneStatus, false, "Phone no. is required");
    }
    if (!/^[0-9]+$/.test(digitsOnly)) {
        return setFieldState(phoneGroup, phoneError, phoneStatus, false, "Only digits please");
    }
    if (digitsOnly.length !== 10) {
        return setFieldState(phoneGroup, phoneError, phoneStatus, false, "Phone no. should be 10 digits");
    }
    return setFieldState(phoneGroup, phoneError, phoneStatus, true, "");
}

function validateEmail() {
    const email = document.getElementById("contact-email").value.trim();

    if (email.length === 0) {
        return setFieldState(emailGroup, emailError, emailStatus, false, "Email is required");
    }
    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
        return setFieldState(emailGroup, emailError, emailStatus, false, "Please enter a valid email");
    }
    return setFieldState(emailGroup, emailError, emailStatus, true, "");
}

function validateMessage() {
    const message = document.getElementById("contact-message").value.trim();
    const required = 30;
    const left = required - message.length;

    if (left > 0) {
        return setFieldState(
            messageGroup,
            messageError,
            messageStatus,
            false,
            `${left} more character${left === 1 ? "" : "s"} required`
        );
    }
    return setFieldState(messageGroup, messageError, messageStatus, true, "");
}

function showSubmitBanner(message, isSuccess) {
    clearTimeout(submitBannerTimer);
    submitError.classList.toggle("success", isSuccess);
    submitError.style.display = "block";
    submitError.textContent = message;

    submitBannerTimer = setTimeout(() => {
        submitError.style.display = "none";
    }, isSuccess ? 4000 : 3000);
}

function resetFieldStates() {
    [nameGroup, phoneGroup, emailGroup, messageGroup].forEach((group) => {
        group.classList.remove("valid", "invalid");
    });
    [nameStatus, phoneStatus, emailStatus, messageStatus].forEach((status) => {
        status.innerHTML = "";
    });
    [nameError, phoneError, emailError, messageError].forEach((err) => {
        err.textContent = "";
    });
}

function validateForm() {
    const isNameValid = validateName();
    const isPhoneValid = validatePhone();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isPhoneValid || !isEmailValid || !isMessageValid) {
        showSubmitBanner("Please fix the highlighted errors to submit.", false);
        return false;
    }

    document.getElementById("contact-form").reset();
    resetFieldStates();
    showSubmitBanner("Message sent successfully!", true);
    return false;
}
