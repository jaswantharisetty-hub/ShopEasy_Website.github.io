function addToCart(btn){

    let card = btn.parentElement;

    let img = card.querySelector("img").src;
    let name = card.querySelector("h2").innerText;
    let priceText = card.querySelector("p").innerText;

    let price = parseInt(priceText.replace(/[₹,]/g, ""));

    let item = {
        img: img,
        name: name,
        price: price,
        qty: 1
    };

    //Get existing cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(item);

    //Save back
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart ✅");
}