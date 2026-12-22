
// FOOD ITEMS
const foods = [
    {
        id: 1,
        name: "Chicken Biryani",
        category: "Meals",
        price: 150,
        description: "Delicious and spicy chicken biryani.",
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    {
        id: 2,
        name: "Cheese Burger",
        category: "Snacks",
        price: 100,
        description: "Juicy burger with cheese and vegetables.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
    },
    {
        id: 3,
        name: "Italian Pizza",
        category: "Snacks",
        price: 180,
        description: "Fresh pizza topped with cheese.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
    },
    {
        id: 4,
        name: "French Fries",
        category: "Snacks",
        price: 70,
        description: "Crispy and golden potato fries.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700"
    },
    {
        id: 5,
        name: "Veg Sandwich",
        category: "Snacks",
        price: 80,
        description: "Fresh sandwich with vegetables.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700"
    },
    {
        id: 6,
        name: "Chocolate Milkshake",
        category: "Drinks",
        price: 90,
        description: "Creamy and delicious chocolate shake.",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700"
    },
    {
        id: 7,
        name: "Veg Meals",
        category: "Meals",
        price: 120,
        description: "Complete and tasty vegetarian meal.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
    },
    {
        id: 8,
        name: "Fresh Juice",
        category: "Drinks",
        price: 60,
        description: "Refreshing fresh fruit juice.",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700"
    },
    {
        id: 9,
        name: "Pasta",
        category: "Meals",
        price: 130,
        description: "Creamy and tasty pasta.",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700"
    }
];

// VARIABLES AND SCOPE
var canteenName = "Campus Canteen";
let studentCount = 100;
const taxRate = 0.05;

// FUNCTION SCOPE EXAMPLE
function showCanteenName() {
    let message = "Welcome to " + canteenName;
    return message;
}

// CART
let cart = [];

// DISPLAY FOOD ITEMS
function displayFoods(foodList) {
    const foodGrid = document.getElementById("foodGrid");

    foodGrid.innerHTML = "";

    if (foodList.length === 0) {
        foodGrid.innerHTML = "<p>No food items found.</p>";
        return;
    }

    foodList.forEach(function(food) {
        foodGrid.innerHTML += `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}"
                     onerror="this.src='https://placehold.co/600x400?text=Food+Image'">
                <div class="food-info">
                    <h3>${food.name}</h3>
                    <p>${food.description}</p>
                    <div class="food-bottom">
                        <span class="food-price">₹${food.price}</span>
                        <button class="add-btn" onclick="addToCart(${food.id})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

displayFoods(foods);

// SEARCH FOOD
document.getElementById("foodSearch").addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();

    const filteredFoods = foods.filter(function(food) {
        return food.name.toLowerCase().includes(searchValue);
    });

    displayFoods(filteredFoods);
});

// FILTER FOOD CATEGORY
document.getElementById("foodCategory").addEventListener("change", function() {
    const selectedCategory = this.value;
    const searchValue = document.getElementById("foodSearch").value.toLowerCase();

    const filteredFoods = foods.filter(function(food) {
        const categoryMatch =
            selectedCategory === "All" || food.category === selectedCategory;

        const searchMatch = food.name.toLowerCase().includes(searchValue);

        return categoryMatch && searchMatch;
    });

    displayFoods(filteredFoods);
});

// ADD FOOD TO CART
function addToCart(foodId) {
    const selectedFood = foods.find(function(food) {
        return food.id === foodId;
    });

    const existingItem = cart.find(function(item) {
        return item.id === foodId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...selectedFood,
            quantity: 1
        });
    }

    renderCart();
}

// REMOVE FOOD FROM CART
function removeFromCart(foodId) {
    cart = cart.filter(function(item) {
        return item.id !== foodId;
    });

    renderCart();
}

// CHANGE QUANTITY
function changeQuantity(foodId, amount) {
    const item = cart.find(function(food) {
        return food.id === foodId;
    });

    if (item) {
        item.quantity += amount;

        if (item.quantity <= 0) {
            removeFromCart(foodId);
        } else {
            renderCart();
        }
    }
}

// DISPLAY CART AND BILL
function renderCart() {
    const cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    } else {
        cartItems.innerHTML = "";

        cart.forEach(function(item) {
            cartItems.innerHTML += `
                <div class="cart-row">
                    <div>
                        <strong>${item.name}</strong>
                        <p>₹${item.price} × ${item.quantity}</p>
                    </div>
                    <div>
                        <button onclick="changeQuantity(${item.id}, -1)">−</button>
                        ${item.quantity}
                        <button onclick="changeQuantity(${item.id}, 1)">+</button>
                        <button onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            `;
        });
    }

    const subtotal = cart.reduce(function(total, item) {
        return total + item.price * item.quantity;
    }, 0);

    const gst = subtotal * taxRate;
    const discount = subtotal >= 300 ? subtotal * 0.10 : 0;
    const finalTotal = subtotal + gst - discount;

    document.getElementById("subtotal").textContent = "₹" + subtotal.toFixed(2);
    document.getElementById("gst").textContent = "₹" + gst.toFixed(2);
    document.getElementById("discount").textContent = "₹" + discount.toFixed(2);
    document.getElementById("total").textContent = "₹" + finalTotal.toFixed(2);
}

// PLACE ORDER
document.getElementById("orderButton").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Please add food items to your cart first!");
        return;
    }

    alert("Your order has been placed successfully!");

    cart = [];
    renderCart();

    document.getElementById("orderMessage").textContent =
        "Thank you! Your order has been placed successfully.";
});

// 1. VARIABLES AND SCOPE DEMONSTRATION
document.getElementById("variableButton").addEventListener("click", function() {
    let output = "";

    output += "var: " + canteenName + "\n";
    output += "let: " + studentCount + "\n";
    output += "const: " + taxRate + "\n";
    output += "Function Scope: " + showCanteenName() + "\n";

    {
        let blockMessage = "This is block scope.";
        output += blockMessage;
    }

    document.getElementById("variableOutput").textContent = output;
});

// 2. FUNCTIONS DEMONSTRATION
document.getElementById("functionButton").addEventListener("click", function() {

    // Function Declaration
    function addNumbers(a, b) {
        return a + b;
    }

    // Function Expression
    const multiplyNumbers = function(a, b) {
        return a * b;
    };

    // Arrow Function
    const subtractNumbers = (a, b) => a - b;

    // Anonymous Function
    const divideNumbers = function(a, b) {
        return a / b;
    };

    // IIFE
    const iifeResult = (function() {
        return "IIFE executed successfully";
    })();

    const output =
        "Function Declaration: " + addNumbers(10, 5) + "\n" +
        "Function Expression: " + multiplyNumbers(10, 5) + "\n" +
        "Arrow Function: " + subtractNumbers(10, 5) + "\n" +
        "Anonymous Function: " + divideNumbers(10, 5) + "\n" +
        iifeResult;

    document.getElementById("functionOutput").textContent = output;
});

// 3. MOUSE EVENTS
const mouseArea = document.getElementById("mouseArea");
const mouseOutput = document.getElementById("mouseOutput");

mouseArea.addEventListener("mouseover", function() {
    mouseArea.classList.add("active");
    mouseOutput.textContent = "Mouse Over Event!";
});

mouseArea.addEventListener("mouseout", function() {
    mouseArea.classList.remove("active");
    mouseOutput.textContent = "Mouse Out Event!";
});

mouseArea.addEventListener("dblclick", function() {
    mouseOutput.textContent = "Double Click Event!";
});

mouseArea.addEventListener("mousedown", function() {
    mouseOutput.textContent = "Mouse Down Event!";
});

mouseArea.addEventListener("mouseup", function() {
    mouseOutput.textContent = "Mouse Up Event!";
});

// 4. KEYBOARD EVENTS
const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");

keyboardInput.addEventListener("keydown", function(event) {
    keyboardOutput.textContent = "Key Down: " + event.key;
});

keyboardInput.addEventListener("keyup", function(event) {
    keyboardOutput.textContent = "Key Up: " + event.key;
});

// 5. FORM EVENTS
const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");

studentName.addEventListener("focus", function() {
    studentName.style.border = "2px solid #e77e2d";
});

studentName.addEventListener("blur", function() {
    studentName.style.border = "1px solid #d8c9bc";
});

studentEmail.addEventListener("change", function() {
    document.getElementById("formOutput").textContent =
        "Email field changed.";
});

document.getElementById("demoForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formOutput").textContent =
        "Welcome " + studentName.value + "! Your details are submitted.";

    this.reset();
});

// 6. EVENT LISTENER
function eventDemo() {
    document.getElementById("eventOutput").textContent =
        "Button click event is working!";
}

document.getElementById("eventButton").addEventListener("click", eventDemo);

document.getElementById("removeEventButton").addEventListener("click", function() {
    document.getElementById("eventButton").removeEventListener("click", eventDemo);

    document.getElementById("eventOutput").textContent =
        "Event listener removed. Click Event button again to test.";
});

// 7. POPUP BOXES
document.getElementById("alertButton").addEventListener("click", function() {
    alert("Welcome to Campus Canteen!");
});

document.getElementById("confirmButton").addEventListener("click", function() {
    const answer = confirm("Do you like Campus Canteen?");

    document.getElementById("popupOutput").textContent =
        answer ? "Thank you for your feedback!" : "Thank you for visiting!";
});

document.getElementById("promptButton").addEventListener("click", function() {
    const name = prompt("Please enter your name:");

    document.getElementById("popupOutput").textContent =
        name ? "Hello " + name + "! Welcome." : "You did not enter your name.";
});

// 8. CUSTOM EVENT
const customEventButton = document.getElementById("customEventButton");

customEventButton.addEventListener("click", function() {
    const foodEvent = new CustomEvent("foodSelected", {
        detail: {
            message: "Custom event triggered successfully!"
        }
    });

    document.dispatchEvent(foodEvent);
});

document.addEventListener("foodSelected", function(event) {
    document.getElementById("customEventOutput").textContent =
        event.detail.message;
});

// MOBILE MENU
document.getElementById("menuToggle").addEventListener("click", function() {
    document.getElementById("navLinks").classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navLinks").classList.remove("show");
    });
});
