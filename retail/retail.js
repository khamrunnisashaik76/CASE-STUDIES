/*************************
 AUTHENTICATION LOGIC
**************************/

// Check login status (Navbar control)
function checkLogin() {
  const user = localStorage.getItem("loggedInUser");

  const loginLink = document.getElementById("loginLink");
  const signupLink = document.getElementById("signupLink");
  const logoutBtn = document.getElementById("logoutBtn");

  if (loginLink && signupLink && logoutBtn) {
    loginLink.style.display = user ? "none" : "block";
    signupLink.style.display = user ? "none" : "block";
    logoutBtn.style.display = user ? "block" : "none";
  }
}

// Logout
function logout() {
  localStorage.removeItem("loggedInUser");
  alert("Logged out successfully");
  window.location.href = "login.html";
}

/*************************
 SIGNUP
**************************/
function signup(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;

  if (!name || !email || !password || !confirm) {
    alert("All fields are required");
    return;
  }

  if (!email.includes("@")) {
    alert("Invalid email format");
    return;
  }

  if (password !== confirm) {
    alert("Passwords do not match");
    return;
  }

  localStorage.setItem("user", JSON.stringify({ name, email, password }));
  alert("Signup successful");
  window.location.href = "login.html";
}

/*************************
 LOGIN
**************************/
function login(e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPass").value;

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("No user found. Please signup.");
    return;
  }

  if (email === user.email && password === user.password) {
    localStorage.setItem("loggedInUser", user.email);
    alert("Login successful");
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials");
  }
}

/*************************
 PRODUCT DATA
**************************/
const products = [
  { id: 1, name: "Apple", category: "Fruits", price: 120, stock: true },
  { id: 2, name: "Tomato", category: "Vegetables", price: 40, stock: true },
  { id: 3, name: "Rice", category: "Millets", price: 80, stock: true },
  { id: 4, name: "Chilli Powder", category: "Spices", price: 60, stock: false }
];

/*************************
 DISPLAY PRODUCTS
**************************/
function displayProducts(list = products) {
  const container = document.getElementById("productList");
  if (!container) return;

  container.innerHTML = "";

  list.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p>Price: ₹${p.price}</p>
      <p>${p.stock ? "In Stock" : "Out of Stock"}</p>
      <button ${!p.stock ? "disabled" : ""} onclick="addToCart(${p.id})">
        Add to Cart
      </button>
    `;

    container.appendChild(div);
  });
}

/*************************
 SEARCH PRODUCTS
**************************/
function searchProduct(value) {
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value.toLowerCase()) ||
    p.category.toLowerCase().includes(value.toLowerCase())
  );
  displayProducts(filtered);
}

/*************************
 CART LOGIC
**************************/
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.id === id);

  cart.push({ ...product, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Product added to cart");
}

function displayCart() {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  const cartDiv = document.getElementById("cartItems");
  const totalDiv = document.getElementById("total");

  if (!cartDiv || !totalDiv) return;

  let total = 0;
  cartDiv.innerHTML = "";

  cartItems.forEach((item, index) => {
    total += item.price * item.quantity;

    cartDiv.innerHTML += `
      <div>
        <h4>${item.name}</h4>
        <p>₹${item.price} x ${item.quantity}</p>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
  });

  const tax = total * 0.05;
  totalDiv.innerHTML = `
    Subtotal: ₹${total}<br>
    Tax (5%): ₹${tax}<br>
    <strong>Total: ₹${total + tax}</strong>
  `;
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

/*************************
 CONTACT FORM
**************************/
function contact(e) {
  e.preventDefault();
  alert("Thank you for contacting us!");
}

/*************************
 INITIAL LOAD
**************************/
checkLogin();
displayProducts();
displayCart();
