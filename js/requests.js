
const requests = [
    {
        id: "001",
        title: "Computer Problem",
        category: "IT",
        priority: "High",
        status: "In Progress",
        createdAt: "Apr 12, 2025 10:24",
        customerName: "Anna Grigoryan",
        customerEmail: "anna@gmail.com",
        assignedWorker: "Aram Petrosyan"
    },
    {
        id: "002",
        title: "Office Equipment Request",
        category: "General",
        priority: "Medium",
        status: "New",
        createdAt: "Apr 12, 2025 09:15",
        customerName: "David Sargsyan",
        customerEmail: "david@gmail.com",
        assignedWorker: "Not assigned"
    },
    {
        id: "003",
        title: "Document Processing",
        category: "Administrative",
        priority: "Low",
        status: "Resolved",
        createdAt: "Apr 11, 2025 12:15",
        customerName: "Mariam Hakobyan",
        customerEmail: "mariam@gmail.com",
        assignedWorker: "Lilit Hakobyan"
    },
    {
        id: "004",
        title: "Software Installation",
        category: "IT",
        priority: "Medium",
        status: "In Progress",
        createdAt: "Apr 10, 2025 14:10",
        customerName: "Arman Petrosyan",
        customerEmail: "arman@gmail.com",
        assignedWorker: "Aram Petrosyan"
    },
    {
        id: "005",
        title: "Payment Issue",
        category: "Finance",
        priority: "High",
        status: "New",
        createdAt: "Apr 11, 2025 11:55",
        customerName: "Narek Grigoryan",
        customerEmail: "narek@gmail.com",
        assignedWorker: "Not assigned"
    },
    {
        id: "006",
        title: "Salary Information Request",
        category: "Finance",
        priority: "Low",
        status: "Resolved",
        createdAt: "Apr 09, 2025 10:15",
        customerName: "Ani Mkrtchyan",
        customerEmail: "ani@gmail.com",
        assignedWorker: "Lilit Hakobyan"
    },
    {
        id: "007",
        title: "Printer Not Working",
        category: "Technical Support",
        priority: "Medium",
        status: "In Progress",
        createdAt: "Apr 08, 2025 09:00",
        customerName: "Gor Vardanyan",
        customerEmail: "gor@gmail.com",
        assignedWorker: "Aram Petrosyan"
    },
    {
        id: "008",
        title: "Employee Account Access",
        category: "HR",
        priority: "High",
        status: "New",
        createdAt: "Apr 11, 2025 12:15",
        customerName: "Sona Avagyan",
        customerEmail: "sona@gmail.com",
        assignedWorker: "Not assigned"
    }
];


// ===== LOAD SAVED DATA =====

const savedUpdates = JSON.parse(localStorage.getItem("requestUpdates")) || {};

for (let i = 0; i < requests.length; i++) {

    const saved = savedUpdates[requests[i].id];

    if (saved) {

        if (saved.priority !== undefined) {
            requests[i].priority = saved.priority;
        }

        if (saved.status !== undefined) {
            requests[i].status = saved.status;
        }

        if (saved.assignedWorker !== undefined) {
            requests[i].assignedWorker = saved.assignedWorker;
        }
    }
}


// ===== DISPLAY REQUESTS =====

function displayRequests() {

    const requestsTable = document.getElementById("requestsTable");

    requestsTable.innerHTML = "";

    for (let i = 0; i < requests.length; i++) {

        requestsTable.innerHTML += `
            <tr>
                <td>#${requests[i].id}</td>

                <td>
                    <a href="request-details.html?id=${requests[i].id}">
                        ${requests[i].title}
                    </a>
                </td>

                <td>${requests[i].category}</td>
                <td>${requests[i].priority}</td>
                <td>${requests[i].status}</td>
                <td>${requests[i].createdAt}</td>
                <td>${requests[i].assignedWorker}</td>

                <td>
                    <a href="request-details.html?id=${requests[i].id}" class="actions">⊙</a>
                </td>
            </tr>
        `;
    }
}


// ===== DISPLAY FILTERED REQUESTS =====

function displayFilteredRequests(filteredRequests) {

    const requestsTable = document.getElementById("requestsTable");

    requestsTable.innerHTML = "";

    for (let i = 0; i < filteredRequests.length; i++) {

        requestsTable.innerHTML += `
            <tr>
                <td>#${filteredRequests[i].id}</td>

                <td>
                    <a href="request-details.html?id=${filteredRequests[i].id}">
                        ${filteredRequests[i].title}
                    </a>
                </td>

                <td>${filteredRequests[i].category}</td>
                <td>${filteredRequests[i].priority}</td>
                <td>${filteredRequests[i].status}</td>
                <td>${filteredRequests[i].createdAt}</td>
                <td>${filteredRequests[i].assignedWorker}</td>

                <td>
                    <a href="request-details.html?id=${filteredRequests[i].id}" class="actions">⊙</a>
                </td>
            </tr>
        `;
    }
}


// ===== SEARCH AND FILTERS =====

const searchInput = document.getElementById("searchInput");

const statusFilter = document.getElementById("statusFilter");
const priorityFilter = document.getElementById("priorityFilter");
const categoryFilter = document.getElementById("categoryFilter");


function filterRequests() {

    const searchValue = searchInput.value.toLowerCase();

    const selectedStatus = statusFilter.value;
    const selectedPriority = priorityFilter.value;
    const selectedCategory = categoryFilter.value;

    const filteredRequests = requests.filter(function(request) {

        const matchesSearch =
            request.title.toLowerCase().includes(searchValue) ||
            request.category.toLowerCase().includes(searchValue) ||
            request.id.includes(searchValue) ||
            request.customerName.toLowerCase().includes(searchValue) ||
            request.customerEmail.toLowerCase().includes(searchValue);

        const matchesStatus =
            selectedStatus === "" || request.status === selectedStatus;

        const matchesPriority =
            selectedPriority === "" || request.priority === selectedPriority;

        const matchesCategory =
            selectedCategory === "" || request.category === selectedCategory;

        return matchesSearch &&
               matchesStatus &&
               matchesPriority &&
               matchesCategory;

    });

    displayFilteredRequests(filteredRequests);
}


// ===== EVENT LISTENERS =====

searchInput.addEventListener("input", filterRequests);

statusFilter.addEventListener("change", filterRequests);

priorityFilter.addEventListener("change", filterRequests);

categoryFilter.addEventListener("change", filterRequests);


// ===== INITIAL DISPLAY =====

displayRequests();
