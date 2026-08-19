function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart!");
}


function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cart-items");
    let total = document.getElementById("total");

    if (!cartItems) {
        return;
    }

    cartItems.innerHTML = "";

    let totalPrice = 0;

    cart.forEach((item, index) => {

        totalPrice += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price}</p>
                </div>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    total.innerText = totalPrice;
}


function removeFromCart(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}


displayCart();

/* Payment Form Validation */

let paymentForm = document.getElementById("payment-form");

if (paymentForm) {

    paymentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let address = document.getElementById("address").value.trim();
        let card = document.getElementById("card").value.trim();
        let expiry = document.getElementById("expiry").value.trim();
        let cvv = document.getElementById("cvv").value.trim();


        if (name.length < 3) {
            alert("Please enter a valid name.");
            return;
        }

        if (!email.includes("@")) {
            alert("Please enter a valid email.");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Phone number must contain 10 digits.");
            return;
        }

        if (address.length < 10) {
            alert("Please enter a valid address.");
            return;
        }

        if (!/^[0-9]{16}$/.test(card)) {
            alert("Card number must contain 16 digits.");
            return;
        }

        if (!/^[0-9]{3}$/.test(cvv)) {
            alert("CVV must contain 3 digits.");
            return;
        }

        alert("Payment successful! Thank you for shopping with SoleX.");

        localStorage.removeItem("cart");

        paymentForm.reset();

    });
}