// ==========================
// GodGive2Thrift Cart System
// ==========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add product
function addToCart(name, price){

    let product = cart.find(item => item.name === name);

    if(product){

        product.quantity++;

    }else{

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart!");
let user = JSON.parse(localStorage.getItem("user"));

if(localStorage.getItem("loggedIn") === "true" && user){

    document.getElementById("loginLink").innerHTML =
    "👤 " + user.name;

}
}