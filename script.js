var inventory = [
    "Dell XPS 13",
    "Dell Inspiron 15",
    "Dell Latitude 5430",
    "Dell Vostro 3520",
    "Dell Alienware M18"
];

displayInventory();

function displayInventory() {

    var list = document.getElementById("inventoryList");

    list.innerHTML = "";

    for (var i = 0; i < inventory.length; i++) {

        var card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <h4>${inventory[i]}</h4>
            <p class="status">In Stock</p>
        `;

        list.appendChild(card);
    }

    document.getElementById("count").innerHTML =
        "Total Products : " + inventory.length;
}

function addProduct() {

    var product =
        document.getElementById("addInput").value.trim();

    if (product === "") {

        document.getElementById("message").innerHTML =
            "⚠ Please enter a product name";

        return;
    }

    inventory.push(product);

    displayInventory();

    document.getElementById("message").innerHTML =
        "✅ " + product + " added successfully";

    document.getElementById("addInput").value = "";
}

function removeProduct() {

    var product =
        document.getElementById("removeInput").value.trim();

    var index = inventory.indexOf(product);

    if (index !== -1) {

        inventory.splice(index, 1);

        displayInventory();

        document.getElementById("message").innerHTML =
            "🗑 " + product + " removed successfully";
    }
    else {

        document.getElementById("message").innerHTML =
            "❌ Product not found";
    }

    document.getElementById("removeInput").value = "";
}

function checkAvailability() {

    var product =
        document.getElementById("checkInput").value.trim();

    if (inventory.includes(product)) {

        document.getElementById("message").innerHTML =
            "✅ " + product + " is currently in stock";
    }
    else {

        document.getElementById("message").innerHTML =
            "❌ " + product + " is out of stock";
    }

    document.getElementById("checkInput").value = "";
}

function searchProduct() {

    var product =
        document.getElementById("searchInput").value.trim();

    if (inventory.includes(product)) {

        document.getElementById("message").innerHTML =
            "🔍 Product Found : " + product;
    }
    else {

        document.getElementById("message").innerHTML =
            "❌ Product Not Found";
    }

    document.getElementById("searchInput").value = "";
}