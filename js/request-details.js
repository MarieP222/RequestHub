
 // ===== GET REQUEST ID FROM URL =====

const urlParams = new URLSearchParams(window.location.search);

let requestID = (urlParams.get("id") || "").replace("#", "").trim();

if (requestID !== "") {
    requestID = requestID.padStart(3, "0");
}


// ===== REQUESTS =====

const requests = [
    {
        id: "001",
        title: "Computer Problem",
        category: "IT",
        priority: "High",
        status: "In Progress",
        description: "My computer is running very slow and keeps freezing when I open multiple tabs. Please check and help me fix the issue.",
        assignedWorker: "Aram Petrosyan",
        workerDepartment: "IT Department",
        userName: "Anna Grigoryan",
        userEmail: "anna@gmail.com",
        createdAt: "Apr 12, 2025 10:24",
        stage: "Waiting for IT Department",
        activity: [
            { date: "Apr 12, 2025 10:24", title: "Request created", description: "By Anna Grigoryan (User)" },
            { date: "Apr 12, 2025 11:03", title: "Status changed to In Progress", description: "By Admin" },
            { date: "Apr 12, 2025 14:32", title: "Comment added", description: "By Aram Petrosyan", comment: "\"I am checking your computer now. Please keep it on.\"" }
        ]
    },
    {
        id: "002",
        title: "Office Equipment Request",
        category: "General",
        priority: "Medium",
        status: "New",
        description: "I need assistance with office equipment.",
        assignedWorker: "Not assigned",
        workerDepartment: "General Department",
        userName: "David Sargsyan",
        userEmail: "david@gmail.com",
        createdAt: "Apr 12, 2025 09:15",
        stage: "Waiting for assignment",
        activity: [
            { date: "Apr 12, 2025 09:15", title: "Request created", description: "By David Sargsyan (User)" }
        ]
    },
    {
        id: "003",
        title: "Document Processing",
        category: "Administrative",
        priority: "Low",
        status: "Resolved",
        description: "I need assistance with document processing.",
        assignedWorker: "Lilit Hakobyan",
        workerDepartment: "Administrative Department",
        userName: "Mariam Hakobyan",
        userEmail: "mariam@gmail.com",
        createdAt: "Apr 11, 2025 12:15",
        stage: "Completed",
        activity: [
            { date: "Apr 11, 2025 12:15", title: "Request created", description: "By Mariam Hakobyan (User)" },
            { date: "Apr 11, 2025 15:30", title: "Request resolved", description: "By Lilit Hakobyan" }
        ]
    },
    {
        id: "004",
        title: "Software Installation",
        category: "IT",
        priority: "Medium",
        status: "In Progress",
        description: "I need help installing software.",
        assignedWorker: "Aram Petrosyan",
        workerDepartment: "IT Department",
        userName: "Arman Petrosyan",
        userEmail: "arman@gmail.com",
        createdAt: "Apr 10, 2025 14:10",
        stage: "Waiting for IT Department",
        activity: [
            { date: "Apr 10, 2025 14:10", title: "Request created", description: "By Arman Petrosyan (User)" },
            { date: "Apr 10, 2025 15:00", title: "Status changed to In Progress", description: "By Admin" }
        ]
    },
    {
        id: "005",
        title: "Payment Issue",
        category: "Finance",
        priority: "High",
        status: "New",
        description: "I have a problem with a payment.",
        assignedWorker: "Not assigned",
        workerDepartment: "Finance Department",
        userName: "Narek Grigoryan",
        userEmail: "narek@gmail.com",
        createdAt: "Apr 11, 2025 11:55",
        stage: "Waiting for assignment",
        activity: [
            { date: "Apr 11, 2025 11:55", title: "Request created", description: "By Narek Grigoryan (User)" }
        ]
    },
    {
        id: "006",
        title: "Salary Information Request",
        category: "Finance",
        priority: "Low",
        status: "Resolved",
        description: "I would like to request information about my salary.",
        assignedWorker: "Lilit Hakobyan",
        workerDepartment: "Finance Department",
        userName: "Ani Mkrtchyan",
        userEmail: "ani@gmail.com",
        createdAt: "Apr 09, 2025 10:15",
        stage: "Completed",
        activity: [
            { date: "Apr 09, 2025 10:15", title: "Request created", description: "By Ani Mkrtchyan (User)" },
            { date: "Apr 09, 2025 13:00", title: "Request resolved", description: "By Lilit Hakobyan" }
        ]
    },
    {
        id: "007",
        title: "Printer Not Working",
        category: "Technical Support",
        priority: "Medium",
        status: "In Progress",
        description: "The printer is not working.",
        assignedWorker: "Aram Petrosyan",
        workerDepartment: "Technical Support Department",
        userName: "Gor Vardanyan",
        userEmail: "gor@gmail.com",
        createdAt: "Apr 08, 2025 09:00",
        stage: "Waiting for Technical Support Department",
        activity: [
            { date: "Apr 08, 2025 09:00", title: "Request created", description: "By Gor Vardanyan (User)" },
            { date: "Apr 08, 2025 10:00", title: "Status changed to In Progress", description: "By Admin" }
        ]
    },
    {
        id: "008",
        title: "Employee Account Access",
        category: "HR",
        priority: "High",
        status: "New",
        description: "I need access to an employee account.",
        assignedWorker: "Not assigned",
        workerDepartment: "HR Department",
        userName: "Sona Avagyan",
        userEmail: "sona@gmail.com",
        createdAt: "Apr 11, 2025 12:15",
        stage: "Waiting for assignment",
        activity: [
            { date: "Apr 11, 2025 12:15", title: "Request created", description: "By Sona Avagyan (User)" }
        ]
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

        if (saved.workerDepartment !== undefined) {
            requests[i].workerDepartment = saved.workerDepartment;
        }

        if (saved.stage !== undefined) {
            requests[i].stage = saved.stage;
        }

        if (saved.deadline !== undefined) {
            requests[i].deadline = saved.deadline;
        }

        if (saved.activity !== undefined) {
            requests[i].activity = saved.activity;
        }
    }
}


// ===== FIND CURRENT REQUEST =====

const currentRequest = requests.find(function(request) {
    return request.id === requestID;
});


// ===== SAVE REQUEST =====

function saveRequest() {

    savedUpdates[currentRequest.id] = {
        priority: currentRequest.priority,
        status: currentRequest.status,
        assignedWorker: currentRequest.assignedWorker,
        workerDepartment: currentRequest.workerDepartment,
        stage: currentRequest.stage,
        deadline: currentRequest.deadline || "",
        activity: currentRequest.activity
    };

    localStorage.setItem("requestUpdates", JSON.stringify(savedUpdates));
}


// ===== HELPER FUNCTIONS =====

function getInitials(name) {

    if (name === "Not assigned") {
        return "?";
    }

    return name
        .split(" ")
        .map(function(part) {
            return part[0];
        })
        .join("");
}


function getDepartment(category) {

    if (category === "IT") return "IT Department";
    if (category === "Finance") return "Finance Department";
    if (category === "HR") return "HR Department";
    if (category === "Technical Support") return "Technical Support Department";
    if (category === "Administrative") return "Administrative Department";

    return "General Department";
}


function setText(id, value) {
    document.getElementById(id).textContent = value;
}


// ===== UPDATE TAGS =====

function updateTags() {

    const priority = document.getElementById("requestPriority");
    const status = document.getElementById("requestStatus");

    priority.className = "tag " + currentRequest.priority.toLowerCase();

    status.className = "tag " + currentRequest.status.toLowerCase().replace(" ", "-");
}


// ===== DISPLAY ACTIVITY =====

function displayActivity() {

    const activityHistory = document.getElementById("activityHistory");

    activityHistory.innerHTML = "";

    for (let i = 0; i < currentRequest.activity.length; i++) {

        const item = currentRequest.activity[i];
        const isLast = i === currentRequest.activity.length - 1;

        let marker = "purple";
        let title = item.title;
        let badge = "";
        let badgeClass = "";

        if (title === "Request created") {

            marker = "red";

        } else if (title.indexOf("Status changed to ") === 0) {

            badge = title.replace("Status changed to ", "");
            title = "Status changed to";

        } else if (title === "Request resolved") {

            badge = "Resolved";
            title = "Status changed to";

        }

        if (badge !== "") {

            badgeClass = badge.toLowerCase().replace(" ", "-");

            if (badge === "Resolved") {
                marker = "gray";
            }
        }

        activityHistory.innerHTML += `
            <div class="timeline-item ${isLast ? "last-item" : ""}">
                <div class="timeline-marker ${marker}"></div>
                <div class="timeline-date">${item.date}</div>

                <div class="timeline-content">
                    <h3>${title}${badge ? ` <span class="small-status ${badgeClass}">${badge}</span>` : ""}</h3>
                    <p>${item.description}</p>
                    ${item.comment ? `<p class="comment">${item.comment}</p>` : ""}
                </div>
            </div>
        `;
    }
}


// ===== DISPLAY REQUEST INFORMATION =====

if (currentRequest) {

    setText("requestTitle", "#" + currentRequest.id + " " + currentRequest.title);
    setText("requestId", "#" + currentRequest.id);

    setText("requestCategory", currentRequest.category);
    setText("requestPriority", currentRequest.priority);
    setText("requestStatus", currentRequest.status);

    setText("requestDescription", currentRequest.description);

    setText("assignedWorker", currentRequest.assignedWorker);
    setText("workerDepartment", currentRequest.workerDepartment);
    setText("workerAvatar", getInitials(currentRequest.assignedWorker));

    setText("requestStage", currentRequest.stage);

    setText("userName", currentRequest.userName);
    setText("userEmail", currentRequest.userEmail);
    setText("submittedDate", currentRequest.createdAt);

    document.getElementById("prioritySelect").value = currentRequest.priority;

    document.getElementById("workerSelect").value =
        currentRequest.assignedWorker === "Not assigned"
        ? ""
        : currentRequest.assignedWorker;

    if (currentRequest.deadline) {

        document.getElementById("deadlineInput").value = currentRequest.deadline;

        setText("requestDeadline", "Deadline: " + currentRequest.deadline);
    }

    updateTags();
    displayActivity();

} else {

    setText("requestTitle", "Request not found");

}


// ===== REASSIGN BUTTON =====

document.getElementById("reassignButton").addEventListener("click", function() {

    if (!currentRequest) {
        return;
    }

    const newWorker = prompt("Enter new worker name:");

    if (newWorker && newWorker.trim() !== "") {

        currentRequest.assignedWorker = newWorker.trim();

        currentRequest.workerDepartment = getDepartment(currentRequest.category);

        setText("assignedWorker", currentRequest.assignedWorker);
        setText("workerAvatar", getInitials(currentRequest.assignedWorker));
        setText("workerDepartment", currentRequest.workerDepartment);

        if (currentRequest.status === "New") {

            currentRequest.stage = "Waiting for " + currentRequest.workerDepartment;

            setText("requestStage", currentRequest.stage);
        }

        currentRequest.activity.push({
            date: new Date().toLocaleString(),
            title: "Request reassigned",
            description: "Assigned to " + currentRequest.assignedWorker
        });

        displayActivity();

        saveRequest();

        alert("Worker reassigned successfully!");
    }
});


// ===== OVERRIDE BUTTON =====

document.getElementById("overrideButton").addEventListener("click", function() {

    if (!currentRequest) {
        return;
    }

    const newStatus = prompt("Enter new status: New, In Progress or Resolved");

    if (newStatus === "New" || newStatus === "In Progress" || newStatus === "Resolved") {

        currentRequest.status = newStatus;

        setText("requestStatus", currentRequest.status);

        if (newStatus === "Resolved") {

            currentRequest.stage = "Completed";

        } else if (newStatus === "New") {

            currentRequest.stage = "Waiting for assignment";

        } else {

            currentRequest.stage = "Waiting for " + currentRequest.workerDepartment;
        }

        setText("requestStage", currentRequest.stage);

        updateTags();

        currentRequest.activity.push({
            date: new Date().toLocaleString(),
            title: "Status changed to " + newStatus,
            description: "By Admin"
        });

        displayActivity();

        saveRequest();

        alert("Request status updated successfully!");

    } else if (newStatus !== null) {

        alert("Invalid status!");
    }
});


// ===== ACCEPT & ASSIGN BUTTON =====

document.getElementById("assignButton").addEventListener("click", function() {

    if (!currentRequest) {
        return;
    }

    const selectedPriority = document.getElementById("prioritySelect").value;
    const selectedWorker = document.getElementById("workerSelect").value;
    const selectedDeadline = document.getElementById("deadlineInput").value;

    if (selectedWorker === "") {

        alert("Please select a worker!");
        return;
    }

    if (selectedDeadline === "") {

        alert("Please select a deadline!");
        return;
    }

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const deadlineDate = new Date(selectedDeadline + "T00:00:00");

    if (deadlineDate < today) {

        alert("Deadline cannot be in the past!");
        return;
    }

    currentRequest.priority = selectedPriority;

    currentRequest.assignedWorker = selectedWorker;

    currentRequest.workerDepartment = getDepartment(currentRequest.category);

    currentRequest.status = "In Progress";

    currentRequest.stage = "Waiting for " + currentRequest.workerDepartment;

    currentRequest.deadline = selectedDeadline;


    // UPDATE PAGE

    setText("assignedWorker", currentRequest.assignedWorker);

    setText("workerAvatar", getInitials(currentRequest.assignedWorker));

    setText("workerDepartment", currentRequest.workerDepartment);

    setText("requestPriority", currentRequest.priority);

    setText("requestStatus", currentRequest.status);

    setText("requestStage", currentRequest.stage);

    setText("requestDeadline", "Deadline: " + currentRequest.deadline);


    // UPDATE TAGS

    updateTags();


    // ADD ACTIVITY

    currentRequest.activity.push({
        date: new Date().toLocaleString(),
        title: "Request accepted and assigned",
        description: "Assigned to " + currentRequest.assignedWorker +
                     " | Priority: " + currentRequest.priority +
                     " | Deadline: " + currentRequest.deadline
    });

    displayActivity();


    // SAVE DATA

    saveRequest();


    alert("Request accepted and assigned successfully!");

});
