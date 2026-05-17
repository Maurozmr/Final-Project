/* Javascript for form validation */
/* Created by Mauricio Zamora */

const membershipType = document.getElementById("membershipType");
const basicFields = document.getElementById("basicFields");
const premiumFields = document.getElementById("premiumFields");
const personalTrainingFields = document.getElementById("personalTrainingFields");
const form = document.getElementById("membershipForm");
const formMessage = document.getElementById("formMessage");

/* Hide all membership sections first */
function hideAllSections() {
    basicFields.style.display = "none";
    premiumFields.style.display = "none";
    personalTrainingFields.style.display = "none";
}

/* Show section based on selected membership */
membershipType.addEventListener("change", function () {
    hideAllSections();

    if (membershipType.value === "basic") {
        basicFields.style.display = "block";
    } else if (membershipType.value === "premium") {
        premiumFields.style.display = "block";
    } else if (membershipType.value === "personal") {
        personalTrainingFields.style.display = "block";
    }
});

/* Start with all sections hidden */
hideAllSections();

/* Form validation */
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const age = document.getElementById("age").value.trim();
    const goals = document.getElementById("goals").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    if (membershipType.value === "") {
        formMessage.textContent = "Please select a membership type.";
        formMessage.style.color = "red";
        return;
    }

    if (fullName === "" || email === "" || phone === "" || age === "" || goals === "") {
        formMessage.textContent = "Please complete all required fields.";
        formMessage.style.color = "red";
        return;
    }

    if (!emailPattern.test(email)) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "red";
        return;
    }

    if (!phonePattern.test(phone)) {
        formMessage.textContent = "Please enter a valid 10-digit phone number.";
        formMessage.style.color = "red";
        return;
    }

    if (age < 16) {
        formMessage.textContent = "You must be at least 16 years old to register.";
        formMessage.style.color = "red";
        return;
    }

    formMessage.textContent = "Registration submitted successfully. Welcome to The Coliseum Gym!";
    formMessage.style.color = "green";

    form.reset();
    hideAllSections();
});