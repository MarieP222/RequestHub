
// ======================================
// ELEMENTS
// ======================================

const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const messagesArea = document.getElementById("messagesArea");

const attachModal = document.getElementById("attachRequestModal");
const internalModal = document.getElementById("internalRequestModal");

const requestList = document.getElementById("requestList");
const requestSearch = document.getElementById("requestSearch");

const internalRequestForm = document.getElementById("internalRequestForm");

const channelTitle = document.getElementById("channelTitle");
const channelMembers = document.getElementById("channelMembers");


// ======================================
// DATA
// ======================================

let requests = [
    {
        id: "#001",
        title: "Laptop request",
        priority: "High"
    },
    {
        id: "#002",
        title: "Internal tools access",
        priority: "High"
    },
    {
        id: "#003",
        title: "Software installation",
        priority: "Medium"
    },
    {
        id: "#004",
        title: "Equipment replacement",
        priority: "Medium"
    }
];

let currentChannel = "it-support";
let currentPerson = "Admin";


// ======================================
// LOCAL STORAGE
// ======================================

let savedMessages = JSON.parse(localStorage.getItem("teamChatMessages")) || {};

function saveMessages() {
    localStorage.setItem(
        "teamChatMessages",
        JSON.stringify(savedMessages)
    );
}


// ======================================
// GET CURRENT TIME
// ======================================

function getCurrentTime() {

    return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}


// ======================================
// CREATE MESSAGE
// ======================================

function createMessage(sender, text, request = null) {

    const messageItem = document.createElement("div");
    messageItem.className = "message-item";

    const avatar = document.createElement("div");
    avatar.className = "avatar";

    avatar.textContent = sender === "Admin" ? "AD" : sender
        .split(" ")
        .map(function(part) {
            return part[0];
        })
        .join("")
        .substring(0, 2);

    const messageContent = document.createElement("div");
    messageContent.className = "message-content";

    const messageMeta = document.createElement("div");
    messageMeta.className = "message-meta";

    const senderName = document.createElement("span");
    senderName.className = "sender-name";
    senderName.textContent = sender;

    const messageTime = document.createElement("span");
    messageTime.className = "message-time";
    messageTime.textContent = getCurrentTime();

    messageMeta.appendChild(senderName);
    messageMeta.appendChild(messageTime);

    messageContent.appendChild(messageMeta);


    if (text !== "") {

        const messageText = document.createElement("p");
        messageText.className = "message-text";
        messageText.textContent = text;

        messageContent.appendChild(messageText);

    }


    // ATTACHED REQUEST

    if (request !== null) {

        const requestCard = document.createElement("div");
        requestCard.className = "attached-request-card";

        const requestTitle = document.createElement("div");
        requestTitle.className = "request-card-title";

        requestTitle.textContent = request.id + " " + request.title;

        const requestSubtitle = document.createElement("div");
        requestSubtitle.className = "request-card-subtitle";

        requestSubtitle.textContent = "Priority: " + request.priority;

        requestCard.appendChild(requestTitle);
        requestCard.appendChild(requestSubtitle);

        messageContent.appendChild(requestCard);

    }


    messageItem.appendChild(avatar);
    messageItem.appendChild(messageContent);

    messagesArea.appendChild(messageItem);

    messagesArea.scrollTop = messagesArea.scrollHeight;

}


// ======================================
// ADD MESSAGE TO STORAGE
// ======================================

function addMessage(sender, text, request = null) {

    if (!savedMessages[currentChannel]) {
        savedMessages[currentChannel] = [];
    }

    const message = {
        sender: sender,
        text: text,
        request: request,
        time: getCurrentTime()
    };

    savedMessages[currentChannel].push(message);

    saveMessages();

    createMessage(sender, text, request);

}


// ======================================
// DISPLAY SAVED MESSAGES
// ======================================

function displayMessages() {

    messagesArea.innerHTML = "";

    if (!savedMessages[currentChannel]) {
        savedMessages[currentChannel] = [];
    }

    savedMessages[currentChannel].forEach(function(message) {

        createMessage(
            message.sender,
            message.text,
            message.request
        );

    });

}


// ======================================
// SEND MESSAGE
// ======================================

messageForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const message = messageInput.value.trim();

    if (message === "") {
        return;
    }

    addMessage("Admin", message);

    messageInput.value = "";
    messageInput.focus();

});


// ======================================
// ATTACH EXISTING REQUEST
// ======================================

requestList.addEventListener("click", function(event) {

    const row = event.target.closest(".request-row");

    if (!row) {
        return;
    }

    const request = {
        id: row.querySelector(".req-id").textContent,
        title: row.querySelector(".req-title").textContent,
        priority: row.querySelector(".req-priority").textContent
    };

    addMessage(
        "Admin",
        "Attached an existing request:",
        request
    );

    closeModals();

});


// ======================================
// SEARCH REQUESTS
// ======================================

requestSearch.addEventListener("input", function() {

    const searchText = requestSearch.value.toLowerCase();

    const rows = requestList.querySelectorAll(".request-row");

    rows.forEach(function(row) {

        const text = row.textContent.toLowerCase();

        if (text.includes(searchText)) {
            row.style.display = "flex";
        } else {
            row.style.display = "none";
        }

    });

});


// ======================================
// NEW INTERNAL REQUEST
// ======================================

internalRequestForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("reqTitle").value.trim();

    const priority = document.getElementById("reqPriority").value;

    const description = document.getElementById("reqDescription").value.trim();


    if (title === "" || description === "") {
        alert("Please fill in all fields.");
        return;
    }


    const newId = "#" + String(requests.length + 1).padStart(3, "0");

    const newRequest = {
        id: newId,
        title: title,
        priority: priority
    };


    requests.push(newRequest);


    // ADD REQUEST TO REQUEST LIST

    const row = document.createElement("button");
    row.type = "button";
    row.className = "request-row";

    row.innerHTML = `
        <span class="req-id"></span>
        <span class="req-title"></span>
        <span class="req-dot">·</span>
        <span class="req-priority"></span>
    `;

    row.querySelector(".req-id").textContent = newRequest.id;
    row.querySelector(".req-title").textContent = newRequest.title;
    row.querySelector(".req-priority").textContent = newRequest.priority;

    requestList.appendChild(row);


    // SEND TO CHAT

    addMessage(
        "Admin",
        "New internal request: " + title + ". " + description,
        newRequest
    );


    internalRequestForm.reset();

    closeModals();

    alert("Internal request created successfully!");

});


// ======================================
// CLOSE MODALS
// ======================================

function closeModals() {

    attachModal.style.display = "none";
    internalModal.style.display = "none";

    window.location.hash = "";

    requestSearch.value = "";

    const rows = requestList.querySelectorAll(".request-row");

    rows.forEach(function(row) {
        row.style.display = "flex";
    });

}


// OPEN ATTACH MODAL

document.querySelectorAll('a[href="#attachRequestModal"]').forEach(function(link) {

    link.addEventListener("click", function() {

        attachModal.style.display = "flex";
        internalModal.style.display = "none";

    });

});


// OPEN INTERNAL REQUEST MODAL

document.querySelectorAll('a[href="#internalRequestModal"]').forEach(function(link) {

    link.addEventListener("click", function() {

        internalModal.style.display = "flex";
        attachModal.style.display = "none";

    });

});


// CLOSE BUTTONS

document.querySelectorAll(".btn-cancel").forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();
        closeModals();

    });

});


// CLOSE WHEN CLICKING OUTSIDE

attachModal.addEventListener("click", function(event) {

    if (event.target === attachModal) {
        closeModals();
    }

});

internalModal.addEventListener("click", function(event) {

    if (event.target === internalModal) {
        closeModals();
    }

});


// ======================================
// CHANNEL SWITCHING
// ======================================

const channelLinks = document.querySelectorAll(".channel-link");

channelLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        channelLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        currentChannel = link.textContent.trim().replace("#", "").trim();

        channelTitle.textContent = "# " + currentChannel;

        messageInput.placeholder = "Message #" + currentChannel + " ...";

        displayMessages();

    });

});


// ======================================
// TEAM MEMBER SELECTION
// ======================================

const teamLinks = document.querySelectorAll(".team-link");

teamLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        teamLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        const person = link.textContent.replace("📡", "").replace("☍", "").trim();

        channelTitle.textContent = person;

        channelMembers.textContent = "Private conversation";

        currentPerson = person;

        messageInput.placeholder = "Message " + person + " ...";

    });

});


// ======================================
// INITIAL DISPLAY
// ======================================

displayMessages();
