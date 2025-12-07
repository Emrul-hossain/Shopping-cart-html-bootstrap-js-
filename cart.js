let cart = [];

function addToCart(productId) {
  const item = cart.find(p => p.id === productId);

  if (item) {
    item.quantity++;
  } else {
    const product = products.find(p => p.id === productId);
    cart.push({ ...product, quantity: 1 });
  }

  updateUI();
}

function updateQuantity(id, qty) {
  if (qty < 1) {
    alert("Quantity cannot be less than 1");
    return;
  }

  const item = cart.find(i => i.id === id);
  item.quantity = qty;
  updateUI();
}

function clearCart() {
  cart = [];
  updateUI();
}

function getTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
