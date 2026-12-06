
window.onload = function() {

    const searchInput = document.getElementById("searchCustomer");
    const addCustomerButton = document.getElementById("addCustomer");

    const customerModal = document.getElementById("customerModal");

    const cancelCustomer = document.getElementById("cancelCustomer");
    const saveCustomer = document.getElementById("saveCustomer");

    const customersTable = document.querySelector("tbody");


    // SAVE CUSTOMERS

    function saveCustomers() {

        const allRows = customersTable.querySelectorAll("tr");

        const customers = [];

        allRows.forEach(function(row) {

            customers.push({
                id: row.children[0].textContent,
                organization: row.children[1].textContent,
                contact: row.children[2].textContent,
                phone: row.children[3].textContent,
                requests: row.children[4].textContent,
                date: row.children[5].textContent
            });

        });

        localStorage.setItem("customersData", JSON.stringify(customers));

    }


    // LOAD CUSTOMERS

    function loadCustomers() {

        const savedCustomers = localStorage.getItem("customersData");

        if (savedCustomers !== null) {

            const customers = JSON.parse(savedCustomers);

            customersTable.innerHTML = "";

            customers.forEach(function(customer) {

                const newRow = document.createElement("tr");

                newRow.innerHTML = `
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>
                        <button class="details">◎</button>
                    </td>
                `;

                newRow.children[0].textContent = customer.id;
                newRow.children[1].textContent = customer.organization;
                newRow.children[2].textContent = customer.contact;
                newRow.children[3].textContent = customer.phone;
                newRow.children[4].textContent = customer.requests;
                newRow.children[5].textContent = customer.date;

                customersTable.appendChild(newRow);

            });

        } else {

            saveCustomers();

        }

    }


    // LOAD SAVED DATA

    loadCustomers();


    // OPEN ADD CUSTOMER MODAL

    addCustomerButton.addEventListener("click", function() {

        document.getElementById("customerOrganization").value = "";
        document.getElementById("customerContact").value = "";
        document.getElementById("customerPhone").value = "";

        document.getElementById("modalTitle").textContent = "Add New User";
        saveCustomer.textContent = "Save";

        customerModal.style.display = "flex";

    });


    // CLOSE ADD CUSTOMER MODAL

    cancelCustomer.addEventListener("click", function() {

        customerModal.style.display = "none";

    });


    // SAVE NEW CUSTOMER

    saveCustomer.addEventListener("click", function() {

        const organization = document.getElementById("customerOrganization").value.trim();
        const contact = document.getElementById("customerContact").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();

        if (organization === "" || contact === "" || phone === "") {

            alert("Please fill in all fields!");
            return;

        }


        // CREATE NEW ROW

        const newRow = document.createElement("tr");

        const newID = "#" + String(customersTable.rows.length + 1).padStart(3, "0");

        const today = new Date();

        const date = String(today.getDate()).padStart(2, "0") + "." +
                     String(today.getMonth() + 1).padStart(2, "0") + "." +
                     today.getFullYear();

        newRow.innerHTML = `
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>0 requests</td>
            <td></td>
            <td>
                <button class="details">◎</button>
            </td>
        `;

        newRow.children[0].textContent = newID;
        newRow.children[1].textContent = organization;
        newRow.children[2].textContent = contact;
        newRow.children[3].textContent = phone;
        newRow.children[5].textContent = date;

        customersTable.appendChild(newRow);


        // SAVE DATA

        saveCustomers();


        // CLOSE MODAL

        customerModal.style.display = "none";

        alert("Customer added successfully!");

    });


    // SEARCH CUSTOMERS

    searchInput.addEventListener("input", function() {

        const searchValue = searchInput.value.toLowerCase();

        const allRows = customersTable.querySelectorAll("tr");

        allRows.forEach(function(row) {

            const rowText = row.textContent.toLowerCase();

            if (rowText.includes(searchValue)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });


    // VIEW CUSTOMER DETAILS

    customersTable.addEventListener("click", function(event) {

        if (event.target.classList.contains("details")) {

            const row = event.target.closest("tr");

            const customer = {
                id: row.children[0].textContent,
                organization: row.children[1].textContent,
                contact: row.children[2].textContent,
                phone: row.children[3].textContent,
                requests: row.children[4].textContent,
                date: row.children[5].textContent
            };

            localStorage.setItem("selectedCustomer", JSON.stringify(customer));

            window.location.href = "users_details.html";

        }

    });

};
