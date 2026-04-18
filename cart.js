window.onload = function(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let container = document.getElementById("cart-items");

    cart.forEach((item, index) => {

        let row = document.createElement("div");
        row.className = "cart-row";

        row.innerHTML = `
            <div class="product-info">
                <img src="${item.img}">
                <p><b>${item.name}</b></p>
                <p>₹ ${item.price} 
                <span class="remove" onclick="removeItem(${index})">Remove</span></p>
            </div>

            <div>
                <input type="number" value="${item.qty}" min="1" onchange="updateTotal(this, ${item.price}, ${index})">
            </div>

            <div class="subtotal">₹ ${item.price * item.qty}</div>
        `;

        container.appendChild(row);
    });
    calculateTotal();
};

/*last one*/ 
function calculateTotal(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.qty;
    });

    let tax = subtotal * 0.1;
    let total = subtotal + tax;

    document.getElementById("subtotal").innerText = "₹ " + subtotal;
    document.getElementById("tax").innerText = "₹ " + tax;
    document.getElementById("total").innerText = "₹ " + total;
}


function removeItem(index){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}


function updateTotal(input, price, index){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let qty = input.value;
    cart[index].qty = qty;

    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

/*payment*/
function proceedPayment(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if(cart.length === 0){
        alert("Cart is empty ❌");
        return;
    }

    alert("Payment Successful ✅");

    // Optional: clear cart after payment
    localStorage.removeItem("cart");

    // Reload or redirect
    location.reload();
}