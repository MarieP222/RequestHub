
const pendingTable = document.getElementById("pendingTable");

const detailsModal = document.getElementById("detailsModal");

const closeModal = document.getElementById("closeModal");
const closeModalBottom = document.getElementById("closeModalBottom");

const workerDetails = document.getElementById("workerDetails");


// VIEW APPLICATION

pendingTable.addEventListener("click", function(event) {

    if (event.target.classList.contains("view-btn")) {

        const row = event.target.closest("tr");

        const name = row.cells[1].textContent;
        const email = row.cells[2].textContent;
        const role = row.cells[3].textContent.trim();
        const phone = row.cells[4].textContent;

        document.getElementById("detailName").textContent = name;
        document.getElementById("detailEmail").textContent = email;
        document.getElementById("detailPhone").textContent = phone;
        document.getElementById("detailRole").textContent = role;


        // WORKER DETAILS

        if (role === "Worker") {

            workerDetails.style.display = "block";

            // Sample information

            if (name === "Mariam Gasparyan") {

                document.getElementById("detailDepartment").textContent = "Finance";
                document.getElementById("detailPosition").textContent = "Accountant";
                document.getElementById("detailExperience").textContent = "1-3 years";
                document.getElementById("detailMessage").textContent =
                    "I would like to join the RequestHub team and contribute my professional skills.";

            }

            else if (name === "David Petrosyan") {

                document.getElementById("detailDepartment").textContent = "IT";
                document.getElementById("detailPosition").textContent = "IT Specialist";
                document.getElementById("detailExperience").textContent = "3-5 years";
                document.getElementById("detailMessage").textContent =
                    "I am interested in working with the technical support team.";

            }

        }

        else {

            workerDetails.style.display = "none";

        }


        detailsModal.classList.add("show");

    }

});


// CLOSE MODAL

closeModal.addEventListener("click", function() {

    detailsModal.classList.remove("show");

});


closeModalBottom.addEventListener("click", function() {

    detailsModal.classList.remove("show");

});


// CLOSE WHEN CLICKING OUTSIDE

detailsModal.addEventListener("click", function(event) {

    if (event.target === detailsModal) {

        detailsModal.classList.remove("show");

    }

});


// ACCEPT AND REJECT ARE NOT CONNECTED YET
