const products = [
  // Mobile Phones
  {
    id: 1,
    name: "iPhone 16",
    price: 69999,
    category: "phone",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
  },
  {
    id: 2,
    name: "Samsung Galaxy",
    price: 29999,
    category: "phone",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  },
  {
    id: 3,
    name: "OnePlus Smartphone",
    price: 24999,
    category: "phone",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"
  },
  {
    id: 4,
    name: "Redmi Smartphone",
    price: 14999,
    category: "phone",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"
  },

  // Electronics & Accessories
  {
    id: 5,
    name: "Wireless Headphones",
    price: 1499,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 6,
    name: "Smart Watch",
    price: 1999,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 7,
    name: "Running Shoes",
    price: 2499,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 8,
    name: "Backpack",
    price: 999,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
  },
  {
    id: 9,
    name: "Digital Camera",
    price: 3999,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
  },
  {
    id: 10,
    name: "Sunglasses",
    price: 799,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  },
  {
    id: 11,
    name: "Classic Watch",
    price: 1799,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"
  },
  {
    id: 12,
    name: "Casual Shoes",
    price: 1599,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
  }
];

let cart = [];

const phoneList = document.getElementById("phone-list");
const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalElement = document.getElementById("total");
const searchInput = document.getElementById("search");

// Display products in the correct section
function displayProducts(items, container) {
  container.innerHTML = "";

  if (items.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "No products found.";
    container.appendChild(message);
    return;
  }

  items.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    image.onerror = () => {
      image.alt = product.name + " image unavailable";
    };

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent =
      "₹" + product.price.toLocaleString("en-IN");

    const button = document.createElement("button");
    button.className = "add-btn";
    button.textContent = "Add to Cart";

    button.addEventListener("click", () => {
      addToCart(product.id);
    });

    card.append(image, name, price, button);
    container.appendChild(card);
  });
}

// Show phones and accessories separately
function renderProducts(query = "") {
  const term = query.trim().toLowerCase();

  const filteredPhones = products.filter(product =>
    product.category === "phone" &&
    product.name.toLowerCase().includes(term)
  );

  const filteredAccessories = products.filter(product =>
    product.category === "accessory" &&
    product.name.toLowerCase().includes(term)
  );

  displayProducts(filteredPhones, phoneList);
  displayProducts(filteredAccessories, productList);
}

// Add product to cart
function addToCart(id) {
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: id,
      quantity: 1
    });
  }

  updateCart();
}

// Change quantity
function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();
}

// Remove product
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Update cart and total amount
function updateCart() {
  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "Your cart is empty.";
    cartItems.appendChild(message);
  }

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return;

    const subtotal = product.price * item.quantity;

    total += subtotal;
    count += item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";

    const info = document.createElement("div");

    const name = document.createElement("strong");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent =
      "₹" + subtotal.toLocaleString("en-IN");

    info.append(name, price);

    const controls = document.createElement("div");
    controls.className = "qty-controls";

    const minus = document.createElement("button");
    minus.className = "qty-btn";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Decrease quantity");
    minus.addEventListener("click", () =>
      changeQuantity(item.id, -1)
    );

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const plus = document.createElement("button");
    plus.className = "qty-btn";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Increase quantity");
    plus.addEventListener("click", () =>
      changeQuantity(item.id, 1)
    );

    const remove = document.createElement("button");
    remove.className = "remove-btn";
    remove.textContent = "Remove";
    remove.addEventListener("click", () =>
      removeFromCart(item.id)
    );

    controls.append(minus, quantity, plus, remove);
    row.append(info, controls);
    cartItems.appendChild(row);
  });

  cartCount.textContent = count;
  totalElement.textContent = total.toLocaleString("en-IN");
}

// Search both sections
searchInput.addEventListener("input", () => {
  renderProducts(searchInput.value);
});

// Demo checkout
document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert(
    "Demo checkout only!\nYour total is ₹" +
    totalElement.textContent +
    "\nNo payment has been made."
  );
});

// Start website
renderProducts();
updateCart();