let products = JSON.parse(localStorage.getItem("products")) || [];
let imageData = "";

// Image Upload Preview
document.getElementById("imageFile").addEventListener("change", function(event){

    const file = event.target.files[0];

    if(file){

        const reader = new FileReader();

        reader.onload = function(e){

            imageData = e.target.result;

            document.getElementById("preview").src = imageData;

            document.getElementById("preview").style.display = "block";

        };

        reader.readAsDataURL(file);

    }

});

// Add Product
function addProduct(){

    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let stock = document.getElementById("stock").value;

    if(name=="" || price=="" || stock=="" || imageData==""){

        alert("Complete all fields.");
        return;

    }

    products.push({
        name:name,
        price:price,
        stock:stock,
        image:imageData
    });

    localStorage.setItem("products", JSON.stringify(products));

    displayProducts();

    document.getElementById("name").value="";
    document.getElementById("price").value="";
    document.getElementById("stock").value="";
    document.getElementById("imageFile").value="";
    document.getElementById("preview").style.display="none";

    imageData="";

}

// Display Products
function displayProducts(){

    let table = document.getElementById("productTable");

    table.innerHTML="";

    products.forEach((product,index)=>{

        table.innerHTML += `
        <tr>

        <td>
        <img src="${product.image}" width="80">
        </td>

        <td>${product.name}</td>

        <td>₱${product.price}</td>

        <td>${product.stock}</td>

        <td>
            <button onclick="editProduct(${index})">Edit</button>
            <button onclick="deleteProduct(${index})">Delete</button>
        </td>

        </tr>
        `;

    });

}

// Delete Product
function deleteProduct(index){

    products.splice(index,1);

    localStorage.setItem("products",JSON.stringify(products));

    displayProducts();

}

// Edit Product
function editProduct(index){

    let newName = prompt("Enter new product name:", products[index].name);

    let newPrice = prompt("Enter new price:", products[index].price);

    let newStock = prompt("Enter new stock:", products[index].stock);

    if(newName && newPrice && newStock){

        products[index].name = newName;
        products[index].price = newPrice;
        products[index].stock = newStock;

        localStorage.setItem("products",JSON.stringify(products));

        displayProducts();

        alert("Product updated successfully!");

    }

}
function updateProduct(){

    let product = products.find(p => p.id === editID);


    product.name =
    document.getElementById("productName").value;


    product.price =
    document.getElementById("price").value;


    product.stock =
    document.getElementById("stock").value;


    product.category =
    document.getElementById("category").value;


    displayProducts();

    alert("Product Updated!");

}
// Load products when page opens
displayProducts();