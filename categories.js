
const addButton = document.getElementById("addCategory");

const categoryModal = document.getElementById("categoryModal");

const closeModal = document.getElementById("closeModal");

const cancelButton = document.getElementById("cancelCategory");

const saveButton = document.getElementById("saveCategory");

const categoryName = document.getElementById("categoryName");

const categoriesGrid = document.getElementById("categoriesGrid");


// ADD DELETE BUTTON TO CATEGORY

function addDeleteButton(category) {

    const deleteButton = document.createElement("button");

    deleteButton.className = "delete-category";

    deleteButton.type = "button";

    deleteButton.innerHTML = '<i data-lucide="trash-2"></i>';

    deleteButton.title = "Delete category";

    category.appendChild(deleteButton);

}


// ADD DELETE BUTTONS TO EXISTING CATEGORIES

const existingCards = categoriesGrid.querySelectorAll(".category-card");

existingCards.forEach(function(card) {

    addDeleteButton(card);

});

lucide.createIcons();


// OPEN MODAL

addButton.addEventListener("click", function() {

    categoryModal.style.display = "flex";

    categoryName.focus();

});


// CLOSE MODAL

closeModal.addEventListener("click", function() {

    categoryModal.style.display = "none";

});

cancelButton.addEventListener("click", function() {

    categoryModal.style.display = "none";

});


// SAVE CATEGORY

saveButton.addEventListener("click", function() {

    const name = categoryName.value.trim();

    if (name === "") {

        alert("Please enter category name");

        return;

    }


    // CHECK DUPLICATE

    const existingCategories = categoriesGrid.querySelectorAll("h3");

    for (let i = 0; i < existingCategories.length; i++) {

        if (existingCategories[i].textContent.toLowerCase() === name.toLowerCase()) {

            alert("This category already exists");

            return;

        }

    }


    // CREATE CATEGORY

    const newCategory = document.createElement("div");

    newCategory.className = "category-card";


    const icon = document.createElement("div");

    icon.className = "category-icon";

    icon.innerHTML = '<i data-lucide="folder"></i>';


    const title = document.createElement("h3");

    title.textContent = name;


    newCategory.appendChild(icon);

    newCategory.appendChild(title);


    // ADD DELETE BUTTON

    addDeleteButton(newCategory);


    // ADD TO GRID

    categoriesGrid.appendChild(newCategory);


    // UPDATE ICONS

    lucide.createIcons();


    categoryName.value = "";

    categoryModal.style.display = "none";

});


// DELETE CATEGORY

categoriesGrid.addEventListener("click", function(event) {

    const deleteButton = event.target.closest(".delete-category");

    if (deleteButton) {

        const category = deleteButton.closest(".category-card");

        const categoryTitle = category.querySelector("h3").textContent;

        const answer = confirm("Are you sure you want to delete " + categoryTitle + "?");

        if (answer) {

            category.remove();

        }

    }

});


// CLOSE MODAL WHEN CLICKING OUTSIDE

categoryModal.addEventListener("click", function(event) {

    if (event.target === categoryModal) {

        categoryModal.style.display = "none";

    }

});


// ENTER KEY TO SAVE

categoryName.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        saveButton.click();

    }

});
