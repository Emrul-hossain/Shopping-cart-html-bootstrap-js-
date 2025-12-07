const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalPrice = document.getElementById("total-price");

function displayProducts() {
  products.forEach(product => {
    productList.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <img src="${product.image}" class="card-img-top">
          <div class="card-body">
            <h5>${product.name}</h5>
            <p>${product.description}</p>
            <p><strong>৳${product.price}</strong></p>
            <button class="btn btn-primary" onclick="addToCart(${product.id})">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

function updateUI() {
  cartItems.innerHTML = "";
  cartCount.innerText = cart.length;
  totalPrice.innerText = getTotal();

  cart.forEach(item => {
    cartItems.innerHTML += `
      <div class="d-flex justify-content-between align-items-center border p-2 mb-2">
        <div>
          <strong>${item.name}</strong>
          <p>৳${item.price}</p>
        </div>
        <input type="number" min="1" value="${item.quantity}"
          onchange="updateQuantity(${item.id}, this.value)">
      </div>
    `;
  });
}

displayProducts();
