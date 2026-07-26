// Register
function register(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(name=="" || email=="" || password==""){

        alert("Please fill in all fields.");

        return;

    }

    let user = {

        name:name,
        email:email,
        password:password

    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");

    window.location.href="login.html";

}

// Login
function login(){

    let email=document.getElementById("loginEmail").value;

    let password=document.getElementById("loginPassword").value;

    let user=JSON.parse(localStorage.getItem("user"));

    if(user==null){

        alert("No registered account found.");

        return;

    }

    if(email===user.email && password===user.password){

        alert("Welcome " + user.name + "!");

        localStorage.setItem("loggedIn","true");

        window.location.href="index.html";

    }else{

        alert("Incorrect email or password.");

    }

}