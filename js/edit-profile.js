// ELEMENTS

const profileForm = document.getElementById("profileForm");

const fullName = document.getElementById("full-name");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const department = document.getElementById("department");

const editAdminName = document.getElementById("editAdminName");
const editAvatar = document.getElementById("editAvatar");


// DEFAULT PROFILE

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


// FILL INPUTS

fullName.value = savedProfile.fullName;
phone.value = savedProfile.phone;
email.value = savedProfile.email;
department.value = savedProfile.department;


// DISPLAY ADMIN

function displayAdmin() {

    editAdminName.textContent = savedProfile.fullName;

    const initials = savedProfile.fullName
        .split(" ")
        .filter(Boolean)
        .map(function(word) {
            return word[0];
        })
        .join("")
        .substring(0, 2)
        .toUpperCase();

    editAvatar.textContent = initials || "AD";

}

displayAdmin();


// SAVE CHANGES

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nameValue = fullName.value.trim();
    const phoneValue = phone.value.trim();
    const emailValue = email.value.trim();
    const departmentValue = department.value.trim();


    // EMPTY FIELDS

    if (
        nameValue === "" ||
        phoneValue === "" ||
        emailValue === "" ||
        departmentValue === ""
    ) {

        alert("Please fill in all fields.");
        return;

    }


    // NAME VALIDATION

    if (!/^[A-Za-zԱ-Ֆա-ֆ\s'-]+$/.test(nameValue)) {

        alert("Please enter a valid name.");
        fullName.focus();
        return;

    }


    // PHONE VALIDATION

    if (!/^\+?[0-9\s()-]{7,20}$/.test(phoneValue)) {

        alert("Please enter a valid phone number.");
        phone.focus();
        return;

    }


    // EMAIL VALIDATION

    if (!email.checkValidity()) {

        alert("Please enter a valid email address.");
        email.focus();
        return;

    }


    // UPDATED PROFILE

    const updatedProfile = {

        fullName: nameValue,
        phone: phoneValue,
        email: emailValue,
        department: departmentValue

    };


    // SAVE

    localStorage.setItem("adminProfile", JSON.stringify(updatedProfile));

    alert("Profile updated successfully!");

    window.location.href = "profile.html";

});
