const loginForm= document.getElementById("login-form");
const success= document.getElementById("sucess-message");
 
loginForm.addEventListener("submit",function(e){
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
 
    if(username=="yoshi" && password === "261023"){
    success.style.display = "block";
    success.textContent = "Login Exitoso";
    }else{
    alert("Usuario o password incorrecto");
    }
})