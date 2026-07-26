<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Login | GodGive2Thrift</title>
<link rel="stylesheet" href="/css/style.css">

<style>

.container{
    max-width:400px;
    margin:80px auto;
    background:white;
    padding:30px;
    border-radius:10px;
    box-shadow:0 5px 10px rgba(0,0,0,.2);
}

input{
    width:100%;
    padding:12px;
    margin:10px 0;
}

button{
    width:100%;
    padding:12px;
    background:#111;
    color:white;
    border:none;
    cursor:pointer;
}

button:hover{
    background:#D4AF37;
    color:black;
}

</style>

</head>

<body>

<div class="container">

<h2>Login</h2>

<input
type="email"
id="loginEmail"
placeholder="Email">

<input
type="password"
id="loginPassword"
placeholder="Password">

<button onclick="login()">

Login

</button>

<p>

No account?

<a href="/register">

Register

</a>

</p>

</div>

<script src="/js/auth.js"></script>

</body>
</html>