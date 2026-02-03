// =======================
// DOM (qabashada elements)
// =======================
const form = document.querySelector("form");

const fullName = document.querySelector("input[name='fullname']");
const email = document.querySelector("input[name='email']");
const country = document.querySelector("select[name='country']");
const age = document.querySelector("input[name='age']");
const password = document.querySelector("input[name='password']");
const confirmPassword = document.querySelector("input[name='confirm']");
const accountTypes = document.querySelectorAll("input[name='type']");
const terms = document.querySelector(".checkbox input");

// =======================
// EVENTS
// =======================
form.addEventListener("submit", function (e) {
    e.preventDefault(); // jooji submit-ka default

    if (validateForm()) {
        alert("✅ Registration successful!");
        form.reset();
    }
});

// =======================
// VALIDATION FUNCTIONS
// =======================
function validateForm() {

    // Full name
    if (fullName.value.trim() === "") {
        alert("Fadlan geli full name");
        fullName.focus();
        return false;
    }

    // Email
    if (email.value.trim() === "" || !email.value.includes("@")) {
        alert("Fadlan geli email sax ah");
        email.focus();
        return false;
    }

    // Country
    if (country.value === "Select country") {
        alert("Fadlan dooro country");
        country.focus();
        return false;
    }

    // Age
    if (age.value === "" || age.value < 13) {
        alert("Da'da waa inay ka weyn tahay 13");
        age.focus();
        return false;
    }

    // Password
    if (password.value.length < 6) {
        alert("Password waa inuu ka kooban yahay ugu yaraan 6 xaraf");
        password.focus();
        return false;
    }

    // Confirm password
    if (password.value !== confirmPassword.value) {
        alert("Password iyo confirm password isma la mid aha");
        confirmPassword.focus();
        return false;
    }

    // Account type (radio)
    let selected = false;
    accountTypes.forEach(type => {
        if (type.checked) selected = true;
    });

    if (!selected) {
        alert("Fadlan dooro account type");
        return false;
    }

    // Terms checkbox
    if (!terms.checked) {
        alert("Waa inaad aqbashaa user agreement");
        return false;
    }

    return true;
}