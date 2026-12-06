// LOAD PROFILE

let savedProfile = JSON.parse(localStorage.getItem("adminProfile"));

if (!savedProfile) {

    savedProfile = {
        fullName: "Admin",
        phone: "+374 12 34 56 78",
        email: "admin@supportdesk.com",
        department: "IT Support"
    };

    localStorage.setItem("adminProfile", JSON.stringify(savedProfile));

}


// DISPLAY PROFILE

function displayProfile() {

    document.getElementById("profileName").textContent = savedProfile.fullName;
    document.getElementById("profileFullName").textContent = savedProfile.fullName;

    document.getElementById("profileEmail").textContent = savedProfile.email;

    document.getElementById("infoName").textContent = savedProfile.fullName;
    document.getElementById("infoPhone").textContent = savedProfile.phone;
    document.getElementById("infoEmail").textContent = savedProfile.email;
    

    // INITIALS

    const initials = savedProfile.fullName
        .split(" ")
        .filter(Boolean)
        .map(function(word) {
            return word[0];
        })
        .join("")
        .substring(0, 2)
        .toUpperCase();

    document.getElementById("profileInitials").textContent = initials || "AD";
    document.getElementById("largeAvatar").textContent = initials || "AD";

}

displayProfile();


// EDIT PROFILE BUTTON

const editProfile = document.getElementById("editProfile");

editProfile.addEventListener("click", function() {

    window.location.href = "edit-profile.html";

});


// PASSWORD ELEMENTS

const passwordForm = document.getElementById("passwordForm");

const currentPassword = document.getElementById("currentPassword");
const newPassword = document.getElementById("newPassword");
const confirmPassword = document.getElementById("confirmPassword");

const cancelPassword = document.getElementById("cancelPassword");


// DEMO PASSWORD

let demoPassword = "Admin123!";


// PASSWORD REQUIREMENTS

function checkPasswordRules() {

    const password = newPassword.value;

    document.getElementById("lengthRule").classList.toggle(
        "valid",
        password.length >= 8
    );

    document.getElementById("upperRule").classList.toggle(
        "valid",
        /[A-Z]/.test(password)
    );

    document.getElementById("lowerRule").classList.toggle(
        "valid",
        /[a-z]/.test(password)
    );

    document.getElementById("numberRule").classList.toggle(
        "valid",
        /[0-9]/.test(password)
    );

}

newPassword.addEventListener("input", checkPasswordRules);


// UPDATE PASSWORD

passwordForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const currentValue = currentPassword.value;
    const newValue = newPassword.value;
    const confirmValue = confirmPassword.value;


    // CHECK CURRENT PASSWORD

    if (currentValue !== demoPassword) {

        alert("Current password is incorrect.");
        currentPassword.focus();
        return;

    }


    // CHECK LENGTH

    if (newValue.length < 8) {

        alert("Password must contain at least 8 characters.");
        newPassword.focus();
        return;

    }


    // CHECK UPPERCASE

    if (!/[A-Z]/.test(newValue)) {

        alert("Password must contain an uppercase letter.");
        newPassword.focus();
        return;

    }


    // CHECK LOWERCASE

    if (!/[a-z]/.test(newValue)) {

        alert("Password must contain a lowercase letter.");
        newPassword.focus();
        return;

    }


    // CHECK NUMBER

    if (!/[0-9]/.test(newValue)) {

        alert("Password must contain a number.");
        newPassword.focus();
        return;

    }


    // CHECK CONFIRM PASSWORD

    if (newValue !== confirmValue) {

        alert("Passwords do not match.");
        confirmPassword.focus();
        return;

    }


    // CHECK SAME PASSWORD

    if (newValue === currentValue) {

        alert("New password must be different.");
        return;

    }


    demoPassword = newValue;

    alert("Password updated successfully!");

    passwordForm.reset();

    checkPasswordRules();

});


// CANCEL PASSWORD

cancelPassword.addEventListener("click", function() {

    passwordForm.reset();

    checkPasswordRules();

});
