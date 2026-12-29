const foodItems = [
    { id: 1, name: "Veg Burger", category: "Snacks", price: 80, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500", description: "Fresh and delicious vegetable burger." },
    { id: 2, name: "Pizza", category: "Snacks", price: 150, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500", description: "Cheesy pizza with fresh toppings." },
    { id: 3, name: "French Fries", category: "Snacks", price: 60, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500", description: "Crispy golden french fries." },
    { id: 4, name: "Sandwich", category: "Snacks", price: 70, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500", description: "Fresh vegetable sandwich." },
    { id: 5, name: "Biryani", category: "Meals", price: 180, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500", description: "Delicious spicy biryani." },
    { id: 6, name: "Fried Rice", category: "Meals", price: 120, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500", description: "Hot and tasty fried rice." },
    { id: 7, name: "Idly", category: "Meals", price: 50, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500", description: "Soft idlies served with chutney." },
    { id: 8, name: "Ice Cream", category: "Desserts", price: 50, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500", description: "Sweet and creamy ice cream." },
    { id: 9, name: "Chocolate Cake", category: "Desserts", price: 390, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500", description: "Rich and soft chocolate cake." },
    { id: 10, name: "Cold Coffee", category: "Drinks", price: 70, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500", description: "Refreshing chilled coffee." },
    { id: 11, name: "Fresh Juice", category: "Drinks", price: 60, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500", description: "Fresh and healthy fruit juice." },
    { id: 12, name: "Milkshake", category: "Drinks", price: 90, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500", description: "Delicious creamy milkshake." }
];

let cart = [];

const foodGrid = document.getElementById("foodGrid");
const cartItems = document.getElementById("cartItems");
const foodSearch = document.getElementById("foodSearch");
const foodCategory = document.getElementById("foodCategory");

function displayFood(items) {
    foodGrid.innerHTML = "";

    if (items.length === 0) {
        foodGrid.innerHTML = "<p>No food items found.</p>";
        return;
    }

    items.forEach(food => {
        const card = document.createElement("div");
        card.className = "food-card hvr-float-shadow";

        card.innerHTML = `
            <img src="${food.image}" alt="${food.name}" loading="lazy">
            <div class="food-details">
                <h3>${food.name}</h3>
                <p>${food.description}</p>
                <div class="food-price">₹${food.price}</div>
                <button class="main-btn hvr-grow" onclick="addToCart(${food.id})">
                    Add to Cart
                </button>
            </div>
        `;

        foodGrid.appendChild(card);
    });
}

function searchAndFilterFood() {
    const searchValue = foodSearch.value.toLowerCase();
    const categoryValue = foodCategory.value;

    const filteredItems = foodItems.filter(food => {
        return food.name.toLowerCase().includes(searchValue) &&
            (categoryValue === "All" || food.category === categoryValue);
    });

    displayFood(filteredItems);
}

foodSearch.addEventListener("input", searchAndFilterFood);
foodCategory.addEventListener("change", searchAndFilterFood);

function addToCart(id) {
    const selectedFood = foodItems.find(food => food.id === id);
    if (!selectedFood) return;

    document.getElementById("orderMessage").textContent = "";

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...selectedFood, quantity: 1 });
    }

    updateCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(food => food.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(food => food.id !== id);
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(item => {
        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <h4>${item.name} - ₹${item.price}</h4>
            <div class="cart-actions">
                <button class="quantity-btn hvr-grow" onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn hvr-grow" onclick="changeQuantity(${item.id}, 1)">+</button>
                <button class="remove-btn hvr-grow" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;

        cartItems.appendChild(div);
    });

    calculateBill();
}

function calculateBill() {
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    const discount = subtotal >= 300 ? subtotal * 0.10 : 0;
    const gst = (subtotal - discount) * 0.05;
    const total = subtotal - discount + gst;

    document.getElementById("subtotal").textContent = "₹" + subtotal.toFixed(2);
    document.getElementById("discount").textContent = "₹" + discount.toFixed(2);
    document.getElementById("gst").textContent = "₹" + gst.toFixed(2);
    document.getElementById("total").textContent = "₹" + total.toFixed(2);
}

function placeOrder() {
    if (cart.length === 0) {
        document.getElementById("orderMessage").textContent =
            "Please add items to your cart first!";
        return;
    }

    document.getElementById("orderMessage").textContent =
        "Your order has been placed successfully! Thank you.";

    cart = [];
    updateCart();
}

document.getElementById("orderButton").addEventListener("click", placeOrder);

// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Variables and Scope

document.getElementById("variableButton").addEventListener("click", function () {
    var college = "Campus Canteen";
    let students = 500;
    const rating = 4.5;

    document.getElementById("variableOutput").textContent =
        "var: " + college +
        "\nlet: " + students +
        "\nconst: " + rating +
        "\nAll variables are working!";
});

// JavaScript Functions

document.getElementById("functionButton").addEventListener("click", function () {
    function greet(name) {
        return "Hello " + name;
    }

    const add = (a, b) => a + b;

    document.getElementById("functionOutput").textContent =
        greet("Student") + "\nAddition: " + add(10, 20);
});

// Mouse Events

const mouseArea = document.getElementById("mouseArea");
const mouseOutput = document.getElementById("mouseOutput");

mouseArea.addEventListener("mouseover", function () {
    mouseOutput.textContent = "Mouse is over the area!";
});

mouseArea.addEventListener("mouseout", function () {
    mouseOutput.textContent = "Mouse left the area!";
});

mouseArea.addEventListener("click", function () {
    mouseOutput.textContent = "Mouse clicked the area!";
});

mouseArea.addEventListener("dblclick", function () {
    mouseOutput.textContent = "Mouse double-clicked the area!";
});

// Keyboard Events

const keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function (event) {
    document.getElementById("keyboardOutput").textContent =
        "Key pressed: " + event.key;
});

// Form Events

document.getElementById("demoForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const email = document.getElementById("studentEmail").value;

    document.getElementById("formOutput").textContent =
        "Form submitted successfully!" +
        "\nName: " + name +
        "\nEmail: " + email;

    this.reset();
});

// Event Listeners

const eventButton = document.getElementById("eventButton");
const removeEventButton = document.getElementById("removeEventButton");
const eventOutput = document.getElementById("eventOutput");

function showEventMessage() {
    eventOutput.textContent = "Event Listener is working!";
}

eventButton.addEventListener("click", showEventMessage);

removeEventButton.addEventListener("click", function () {
    eventButton.removeEventListener("click", showEventMessage);
    eventOutput.textContent = "Event Listener has been removed!";
});

// Popup Boxes

document.getElementById("alertButton").addEventListener("click", function () {
    alert("Welcome to Campus Canteen!");
    document.getElementById("popupOutput").textContent =
        "Alert box displayed successfully!";
});

document.getElementById("confirmButton").addEventListener("click", function () {
    const result = confirm("Do you want to continue?");
    document.getElementById("popupOutput").textContent =
        result ? "You selected OK!" : "You selected Cancel!";
});

document.getElementById("promptButton").addEventListener("click", function () {
    const name = prompt("Enter your name:");
    document.getElementById("popupOutput").textContent =
        name ? "Welcome " + name : "You did not enter your name.";
});

// Custom Events

document.getElementById("customEventButton").addEventListener("click", function () {
    const customEvent = new CustomEvent("canteenEvent", {
        detail: "Custom event executed successfully!"
    });

    document.dispatchEvent(customEvent);
});

document.addEventListener("canteenEvent", function (event) {
    document.getElementById("customEventOutput").textContent = event.detail;
});

// AOS Library

if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
}

// CountUp Library

function initializeCounters() {
    const counters = document.querySelectorAll(".counter");

    if (typeof countUp === "undefined" || !countUp.CountUp) {
        console.log("CountUp library not loaded. Showing final numbers.");

        counters.forEach(element => {
            element.textContent = element.dataset.count;
        });

        return;
    }

    counters.forEach(element => {
        const target = Number(element.dataset.count);

        const counter = new countUp.CountUp(element, target, {
            duration: 2
        });

        if (!counter.error) {
            counter.start();
        } else {
            element.textContent = target;
        }
    });
}

initializeCounters();

// Initial Display

displayFood(foodItems);
updateCart();
