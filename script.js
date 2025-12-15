const fname = document.getElementById("fname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const cpassword = document.getElementById("cpassword");
const country = document.getElementById("country");
const terms = document.getElementById("terms");
const submitBtn = document.getElementById("submitBtn");

function showError(id, msg) {
    const div = document.getElementById(id);
    div.textContent = msg;
    div.classList.add("error");
}

function clearError(id) {
    const div = document.getElementById(id);
    div.textContent = "";
    div.classList.remove("error");
}

function validateForm() {
    let valid = true;

    if (fname.value.length < 5) {
        showError("fnameError", "Minimum 5 characters required");
        valid = false;
    } else clearError("fnameError");

    if (!email.value.includes("@")) {
        showError("emailError", "Email must contain @");
        valid = false;
    } else clearError("emailError");

    const passRule = /^(?=.*[A-Z]).{8,}$/;
    if (!passRule.test(password.value)) {
        showError("passError", "8 characters & 1 uppercase required");
        valid = false;
    } else clearError("passError");

    if (password.value !== cpassword.value || cpassword.value === "") {
        showError("cpassError", "Passwords do not match");
        valid = false;
    } else clearError("cpassError");

    if (!document.querySelector('input[name="gender"]:checked')) {
        showError("genderError", "Select gender");
        valid = false;
    } else clearError("genderError");

    if (country.value === "") {
        showError("countryError", "Select country");
        valid = false;
    } else clearError("countryError");

    if (!terms.checked) {
        showError("termsError", "Accept terms & conditions");
        valid = false;
    } else clearError("termsError");

    submitBtn.disabled = !valid;
    return valid;
}

document.querySelectorAll("input, select").forEach(el => {
    el.addEventListener("input", validateForm);
    el.addEventListener("change", validateForm);
});

document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    if (validateForm()) {
        const summary = document.getElementById("summary");
        summary.innerHTML = "";

        const div = document.createElement("div");
        div.classList.add("summary");

        const gender = document.querySelector('input[name="gender"]:checked').value;

        div.innerHTML = `
            <h3>Registration Summary</h3>
            <p><b>Name:</b> ${fname.value}</p>
            <p><b>Email:</b> ${email.value}</p>
            <p><b>Country:</b> ${country.value}</p>
            <p><b>Gender:</b> ${gender}</p>
        `;

        summary.appendChild(div);
    }
});
