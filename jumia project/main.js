
document.getElementById("hamburger").addEventListener("click", function() {
  document.getElementById("navLinks").classList.toggle("show");
});

document.getElementById("searchBtn").addEventListener("click", function() {
  const query = document.getElementById("searchInput").value.trim();
  if (query) {
    alert("Searching for: " + query);
    
  } else {
    alert("Please enter a search term.");
  }
});


document.getElementById("searchInput").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    document.getElementById("searchBtn").click();
  }
});

const params = new URLSearchParams(window.location.search);
const name = params.get('name');
const price = Number(params.get('price'));
const oldPrice = Number(params.get('oldprice'));
const image = params.get('image');

document.getElementById('productName').textContent = name;
document.getElementById('productImage').src = image;
document.getElementById('productPrice').textContent = `Ksh ${price}`;
document.getElementById('productOldPrice').textContent = `Ksh ${oldPrice}`;
document.getElementById('totalPrice').textContent = price;

const quantityInput = document.getElementById('quantity');
const locationSelect = document.getElementById('location');

function updateTotal() {
  const quantity = Number(quantityInput.value);
  const locationCost = Number(locationSelect.value);
  const total = price * quantity + locationCost;
  document.getElementById('totalPrice').textContent = total;
}
quantityInput.addEventListener('input', updateTotal);
locationSelect.addEventListener('change', updateTotal);