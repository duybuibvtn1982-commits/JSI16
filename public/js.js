//const { response } = require("../API");

function Register(){
    const namee = document.getElementById("name").value;
    const passwordd = document.getElementById("password").value;
    const verPasswordd = document.getElementById("verPassword").value;
    const mess = document.getElementById("message");

    mess.style.color = "black";
    mess.innerHTML = "Đang đăng ký...";

    fetch('/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username:namee, password:passwordd, verPassword:verPasswordd })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success){
            mess.style.color = "green";
            mess.innerHTML = "Đăng ký thành công!";
            localStorage.setItem("username", namee);
            localStorage.setItem("password", passwordd);
            window.location.href = 'Main.html';
        }else{
            mess.style.color = "red";
            mess.innerHTML = "Đăng ký thất bại!";
        }
    })
}

function Login(){
    const namee = document.getElementById("name").value;
    const passwordd = document.getElementById("password").value;
    const mess = document.getElementById("message");

    mess.style.color = "black";
    mess.innerHTML = "Đang đăng nhập...";

    fetch('/api/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username:namee, password:passwordd })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success){
            mess.style.color = "green";
            mess.innerHTML = "Đăng nhập thành công!";
            localStorage.setItem("username", namee);
            localStorage.setItem("password", passwordd);
            window.location.href = 'Main.html';
        }else{
            mess.style.color = "red";
            mess.innerHTML = "Đăng nhập thất bại!";
        }
    })
}

function changePassType() {
    const input = document.getElementById("password");
    let btn = document.getElementById("changer");

    input.type = input.type === "password" ? "text" : "password";
    btn.textContent = btn.textContent === "∅" ? "○" : "∅";
}

function changeVerPassType() {
    const input = document.getElementById("verPassword");
    let btn = document.getElementById("verChanger");

    input.type = input.type === "password" ? "text" : "password";
    btn.textContent = btn.textContent === "∅" ? "○" : "∅";
}