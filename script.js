// GLOBAL VARIABLES

var canteenName = "Campus Canteen";
let studentCount = 100;
const taxRate = 0.05;


// FOOD ITEMS

const foods = [
    {
        id: 1,
        name: "Chicken Biryani",
        price: 150,
        category: "Meals",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
        id: 2,
        name: "Cheese Burger",
        price: 100,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 3,
        name: "Italian Pizza",
        price: 180,
        category: "Snacks",
        image: "https://images.unsplash.com/photo- pizza-?w=500"
    },
    {
        id: 4,
        name: "French Fries",
        price: 70,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        id: 5,
        name: "Veg Sandwich",
        price: 80,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
    {
        id: 6,
        name: "Chocolate Milkshake",
        price: 90,
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"
    },
    {
        id: 7,
        name: "Veg Meals",
        price: 120,
        category: "Meals",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500"
    },
    {
        id: 8,
        name: "Fresh Juice",
        price: 60,
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    },
    {
        id: 9,
        name: "Pasta",
        price: 130,
        category: "Meals",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
    }
];


// CART ARRAY

let cart = [];


// HTML ELEMENTS

const foodGrid = document.getElementById("foodGrid");
const foodSearch = document.getElementById("foodSearch");
const foodCategory = document.getElementById("foodCategory");
const cartItems = document.getElementById("cartItems");


// AOS INITIALIZATION

window.addEventListener("load", function () {
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }
});


// COUNTUP LIBRARY

function startCountUp() {
    const counters = [
        { id: "foodCount", value: 9 },
        { id: "categoryCount", value: 3 },
        { id: "activityCount", value: 8 }
    ];

    if (typeof countUp === "undefined") {
        counters.forEach(function (item) {
            document.getElementById(item.id).textContent = item.value;
        });
        return;
    }

    const observer = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const counter = counters.find(function (item) {
                    return item.id === entry.target.id;
                });

                if (counter) {
                    const animation = new countUp.CountUp(
                        counter.id,
                        counter.value,
                        {
                            duration: 2
                        }
                    );

                    if (!animation.error) {
                        animation.start();
                    } else {
                        console.error(animation.error);
                    }
                }

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(function (item) {
        observer.observe(document.getElementById(item.id));
    });
}

startCountUp();


// DISPLAY FOOD ITEMS

function displayFoods(items) {
    foodGrid.innerHTML = "";

    if (items.length === 0) {
        foodGrid.innerHTML = "<p>No food items found.</p>";
        return;
    }

    items.forEach(function (food) {
        const foodCard = document.createElement("div");

        foodCard.className = "food-card";
        foodCard.setAttribute("data-aos", "zoom-in");

        foodCard.innerHTML = `
            <img src="${food.image}" alt="${food.name}">
            <div class="food-info">
                <h3>${food.name}</h3>
                <p>₹${food.price}</p>
                <button class="main-btn" onclick="addToCart(${food.id})">
                    Add to Cart
                </button>
            </div>
        `;

        foodGrid.appendChild(foodCard);
    });

    if (typeof AOS !== "undefined") {
        AOS.refreshHard();
    }
}

displayFoods(foods);


// SEARCH FOOD

function searchFood() {
    const searchValue = foodSearch.value.toLowerCase();
    const categoryValue = foodCategory.value;

    const filteredFoods = foods.filter(function (food) {
        const matchesName = food.name.toLowerCase().includes(searchValue);
        const matchesCategory =
            categoryValue === "All" || food.category === categoryValue;

        return matchesName && matchesCategory;
    });

    displayFoods(filteredFoods);
}

foodSearch.addEventListener("input", searchFood);
foodCategory.addEventListener("change", searchFood);


// ADD TO CART

function addToCart(foodId) {
    const selectedFood = foods.find(function (food) {
        return food.id === foodId;
    });

    const existingItem = cart.find(function (item) {
        return item.id === foodId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: selectedFood.id,
            name: selectedFood.name,
            price: selectedFood.price,
            quantity: 1
        });
    }

    updateCart();
}


// CHANGE QUANTITY

function changeQuantity(foodId, change) {
    const item = cart.find(function (food) {
        return food.id === foodId;
    });

    if (item) {
        item.quantity += change;

        if (item.quantity <= 0) {
            cart = cart.filter(function (food) {
                return food.id !== foodId;
            });
        }
    }

    updateCart();
}


// REMOVE FROM CART

function removeFromCart(foodId) {
    cart = cart.filter(function (item) {
        return item.id !== foodId;
    });

    updateCart();
}


// UPDATE CART

function updateCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    } else {
        cart.forEach(function (item) {
            const row = document.createElement("div");

            row.className = "cart-row";

            row.innerHTML = `
                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">
                        Remove
                    </button>
                </div>
            `;

            cartItems.appendChild(row);
        });
    }

    calculateBill();
}


// BILL CALCULATION

function calculateBill() {
    let subtotal = 0;

    cart.forEach(function (item) {
        subtotal += item.price * item.quantity;
    });

    let gst = subtotal * taxRate;
    let discount = subtotal >= 300 ? subtotal * 0.10 : 0;
    let total = subtotal + gst - discount;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("total").textContent =
        "₹" + total.toFixed(2);
}


// PLACE ORDER

document.getElementById("orderButton").addEventListener("click", function () {
    const orderMessage = document.getElementById("orderMessage");

    if (cart.length === 0) {
        orderMessage.textContent = "Please add food items to your cart.";
        orderMessage.style.color = "#a83232";
        return;
    }

    orderMessage.textContent =
        "Your order has been placed successfully! Thank you for ordering.";

    orderMessage.style.color = "#278044";

    cart = [];
    updateCart();
});


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


// VARIABLES AND SCOPE

document.getElementById("variableButton").addEventListener("click", function () {
    var college = "Campus Canteen";
    let students = 100;
    const tax = 5;

    document.getElementById("variableOutput").textContent =
        "var: " + college +
        "\nlet: " + students +
        "\nconst: " + tax + "%";
});


// JAVASCRIPT FUNCTIONS

document.getElementById("functionButton").addEventListener("click", function () {
    function add(a, b) {
        return a + b;
    }

    const multiply = function (a, b) {
        return a * b;
    };

    const subtract = (a, b) => a - b;

    document.getElementById("functionOutput").textContent =
        "Normal Function: " + add(10, 5) +
        "\nFunction Expression: " + multiply(10, 5) +
        "\nArrow Function: " + subtract(10, 5);
});


// MOUSE EVENTS

const mouseArea = document.getElementById("mouseArea");
const mouseOutput = document.getElementById("mouseOutput");

mouseArea.addEventListener("mouseover", function () {
    mouseOutput.textContent = "Mouse entered the area.";
});

mouseArea.addEventListener("click", function () {
    mouseOutput.textContent = "Mouse clicked.";
});

mouseArea.addEventListener("dblclick", function () {
    mouseOutput.textContent = "Mouse double-clicked.";
});


// KEYBOARD EVENTS

const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");

keyboardInput.addEventListener("keydown", function (event) {
    keyboardOutput.textContent =
        "Key pressed: " + event.key;
});


// FORM EVENTS

document.getElementById("demoForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const email = document.getElementById("studentEmail").value;

    document.getElementById("formOutput").textContent =
        "Name: " + name +
        "\nEmail: " + email;
});


// EVENT LISTENERS

const eventButton = document.getElementById("eventButton");
const removeEventButton = document.getElementById("removeEventButton");
const eventOutput = document.getElementById("eventOutput");

function showEventMessage() {
    eventOutput.textContent = "Event listener executed successfully!";
}

eventButton.addEventListener("click", showEventMessage);

removeEventButton.addEventListener("click", function () {
    eventButton.removeEventListener("click", showEventMessage);
    eventOutput.textContent = "Event listener removed.";
});


// POPUP BOXES

document.getElementById("alertButton").addEventListener("click", function () {
    alert("Welcome to Campus Canteen!");
    document.getElementById("popupOutput").textContent =
        "Alert box displayed.";
});

document.getElementById("confirmButton").addEventListener("click", function () {
    const result = confirm("Do you want to continue?");

    document.getElementById("popupOutput").textContent =
        result ? "You clicked OK." : "You clicked Cancel.";
});

document.getElementById("promptButton").addEventListener("click", function () {
    const name = prompt("Enter your name:");

    document.getElementById("popupOutput").textContent =
        name ? "Hello, " + name + "!" : "No name entered.";
});


// CUSTOM EVENTS

const customEventButton = document.getElementById("customEventButton");
const customEventOutput = document.getElementById("customEventOutput");

document.addEventListener("canteenEvent", function (event) {
    customEventOutput.textContent =
        "Custom event triggered: " + event.detail.message;
});

customEventButton.addEventListener("click", function () {
    const customEvent = new CustomEvent("canteenEvent", {
        detail: {
            message: "Welcome to Campus Canteen!"
        }
    });

    document.dispatchEvent(customEvent);
});