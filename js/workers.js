
window.onload = function() {

    const searchInput = document.getElementById("searchWorker");
    const addWorkerButton = document.getElementById("addWorker");
    const workerModal = document.getElementById("workerModal");
    const cancelWorker = document.getElementById("cancelWorker");
    const saveWorker = document.getElementById("saveWorker");
    const workersTable = document.querySelector("tbody");

    let editingRow = null;


    // SAVE WORKERS

    function saveWorkers() {

        const allRows = document.querySelectorAll("tbody tr");

        const workers = [];

        allRows.forEach(function(row) {

            workers.push({
                id: row.children[0].textContent,
                name: row.children[1].textContent,
                category: row.children[2].textContent,
                email: row.children[3].textContent,
                phone: row.children[4].textContent,
                requests: row.children[5].textContent,
                status: row.children[6].innerHTML
            });

        });

        localStorage.setItem("workersData", JSON.stringify(workers));

    }


    // LOAD WORKERS

    function loadWorkers() {

        const savedWorkers = localStorage.getItem("workersData");

        if (savedWorkers !== null) {

            const workers = JSON.parse(savedWorkers);

            workersTable.innerHTML = "";

            workers.forEach(function(worker) {

                const newRow = document.createElement("tr");

                newRow.innerHTML = `
                    <td>${worker.id}</td>
                    <td>${worker.name}</td>
                    <td>${worker.category}</td>
                    <td>${worker.email}</td>
                    <td>${worker.phone}</td>
                    <td>${worker.requests}</td>
                    <td>${worker.status}</td>
                    <td>
                        <div class="actions">
                            <button class="view">View</button>
                            <button class="edit">Edit</button>
                            <button class="delete">Delete</button>
                        </div>
                    </td>
                `;

                workersTable.appendChild(newRow);

            });

        } else {

            saveWorkers();

        }

    }


    // LOAD SAVED DATA

    loadWorkers();


    // OPEN MODAL

    function openModal() {

        workerModal.style.cssText = `
            display: flex;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background: rgba(23, 41, 66, 0.6);
            justify-content: center;
            align-items: center;
            z-index: 999999;
        `;

    }


    // ADD NEW WORKER

    addWorkerButton.addEventListener("click", function() {

        editingRow = null;

        document.getElementById("workerName").value = "";
        document.getElementById("workerCategory").value = "";
        document.getElementById("workerEmail").value = "";
        document.getElementById("workerPhone").value = "";

        document.querySelector(".modal-content h2").textContent = "Add New Worker";
        saveWorker.textContent = "Save";

        openModal();

    });


    // CLOSE MODAL

    cancelWorker.addEventListener("click", function() {

        workerModal.style.display = "none";
        editingRow = null;

    });


    // SAVE WORKER

    saveWorker.addEventListener("click", function() {

        const name = document.getElementById("workerName").value.trim();
        const category = document.getElementById("workerCategory").value.trim();
        const email = document.getElementById("workerEmail").value.trim();
        const phone = document.getElementById("workerPhone").value.trim();


        // CHECK EMPTY FIELDS

        if (name === "" || category === "" || email === "" || phone === "") {
            alert("Please fill in all fields!");
            return;
        }


        // EDIT EXISTING WORKER

        if (editingRow !== null) {

            editingRow.children[1].textContent = name;
            editingRow.children[2].textContent = category;
            editingRow.children[3].textContent = email;
            editingRow.children[4].textContent = phone;

            alert("Worker updated successfully!");

        }


        // ADD NEW WORKER

        else {

            const newRow = document.createElement("tr");

            newRow.innerHTML = `
                <td>#${String(workersTable.rows.length + 1).padStart(3, "0")}</td>
                <td>${name}</td>
                <td>${category}</td>
                <td>${email}</td>
                <td>${phone}</td>
                <td>0</td>
                <td>
                    <span class="status active-status">Active</span>
                </td>
                <td>
                    <div class="actions">
                        <button class="view">View</button>
                        <button class="edit">Edit</button>
                        <button class="delete">Delete</button>
                    </div>
                </td>
            `;

            workersTable.appendChild(newRow);

            alert("Worker added successfully!");

        }


        // SAVE DATA

        saveWorkers();


        // CLEAR INPUTS

        document.getElementById("workerName").value = "";
        document.getElementById("workerCategory").value = "";
        document.getElementById("workerEmail").value = "";
        document.getElementById("workerPhone").value = "";


        // CLOSE MODAL

        workerModal.style.display = "none";
        editingRow = null;

    });


    // SEARCH WORKERS

    searchInput.addEventListener("input", function() {

        const searchValue = searchInput.value.toLowerCase();

        const allRows = document.querySelectorAll("tbody tr");

        allRows.forEach(function(row) {

            const rowText = row.textContent.toLowerCase();

            if (rowText.includes(searchValue)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });


    // VIEW, EDIT AND DELETE WORKERS

    workersTable.addEventListener("click", function(event) {


        // VIEW WORKER

        if (event.target.classList.contains("view")) {

            const row = event.target.closest("tr");

            const worker = {
                id: row.children[0].textContent,
                name: row.children[1].textContent,
                category: row.children[2].textContent,
                email: row.children[3].textContent,
                phone: row.children[4].textContent
            };

            localStorage.setItem("selectedWorker", JSON.stringify(worker));

            window.location.href = "worker-details.html";

        }


        // EDIT WORKER

        if (event.target.classList.contains("edit")) {

            editingRow = event.target.closest("tr");

            document.getElementById("workerName").value = editingRow.children[1].textContent;
            document.getElementById("workerCategory").value = editingRow.children[2].textContent;
            document.getElementById("workerEmail").value = editingRow.children[3].textContent;
            document.getElementById("workerPhone").value = editingRow.children[4].textContent;

            document.querySelector(".modal-content h2").textContent = "Edit Worker";
            saveWorker.textContent = "Update";

            openModal();

        }


        // DELETE WORKER

        if (event.target.classList.contains("delete")) {

            const row = event.target.closest("tr");

            const workerName = row.children[1].textContent;

            const confirmDelete = confirm(
                "Are you sure you want to delete " + workerName + "?"
            );

            if (confirmDelete) {

                row.remove();

                saveWorkers();

                alert("Worker deleted successfully!");

            }

        }

    });

};
