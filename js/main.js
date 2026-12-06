
console.log("Hello RequestHub!");

// Admin information

const adminName = "Admin";
const adminEmail = "admin@supportdesk.com";

console.log(adminName);
console.log(adminEmail);


// Requests

const requests = [
    {
        id: 1,
        title: "Computer Problem",
        status: "New",
        priority: "High",
        category: "IT",
        assignedWorker: "Aram Petrosyan"
    },
    {
        id: 2,
        title: "Internet Problem",
        status: "In Progress",
        priority: "Medium",
        category: "Network",
        assignedWorker: "Anna Hakobyan"
    },
    {
        id: 3,
        title: "Account Problem",
        status: "Resolved",
        priority: "Low",
        category: "Account",
        assignedWorker: "Aram Petrosyan"
    },
    {
        id: 4,
        title: "Password Problem",
        status: "New",
        priority: "Medium",
        category: "Account",
        assignedWorker: "Anna Hakobyan"
    }
];


// Display request information

console.log(requests[0].id);
console.log(requests[2].status);
console.log(requests[1].assignedWorker);
