
// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});

// GlowNest Product Details
const products = [
    {
        name: "Pearl Drop Earrings",
        description: "Elegant pearl earrings for a graceful look.",
        price: 299,
        image: "images/pearlearrings.jpg"
    },
    {
        name: "Pastel Beaded Bracelet",
        description: "A colourful bracelet for everyday styling.",
        price: 199,
        image: "images/bracelet.jpg"
    },
    {
        name: "Golden Charm Necklace",
        description: "A delicate necklace with golden charms.",
        price: 399,
        image: "images/gold necklace.jpg"
    },
    {
        name: "Floral Clay Earrings",
        description: "Cute handmade floral earrings.",
        price: 249,
        image: "images/clay earrings.jpg"
    },
    {
        name: "Layered Charm Bracelet",
        description: "A stylish bracelet with lovely details.",
        price: 349,
        image: "images/charmbracelet.jpg"
    },
    {
        name: "Pearl Hair Accessories",
        description: "Beautiful pearl accessories for special occasions.",
        price: 179,
        image: "images/hairaccesories.jpg"
    }
];

// Get the product grid from HTML
const productGrid = document.getElementById("product-grid");

// Cart counter
let cartCount = 0;

// Display all products using forEach()
products.forEach(function(product) {

    // Create an article for each product
    const card = document.createElement("article");

    card.classList.add("product-card");

    // Add product information
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <div class="product-info">
            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <span class="product-price">₹${product.price}</span>

            <button class="add-cart-btn" type="button">
                Add to Cart
            </button>
        </div>
    `;

    // Insert the card into the product grid
    productGrid.appendChild(card);

    // Add button functionality
    const button = card.querySelector(".add-cart-btn");

    button.addEventListener("click", function() {

        cartCount++;

        document.getElementById("cart-count").textContent = cartCount;

        document.getElementById("cart-message").textContent =
            product.name + " added to your cart!";
    });

});

