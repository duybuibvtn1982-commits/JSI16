//const { response } = require("../API");

function Register(){
    const namee = document.getElementById("name").value;
    const passwordd = document.getElementById("password").value;
    const verPasswordd = document.getElementById("verPassword").value;
    const mess = document.getElementById("message");
    const emaill = document.getElementById("email").value;

    if (!namee && !passwordd && !verPasswordd && !emaill) {
        mess.style.color = "red"
        mess.innerHTML = "Phải nhập tất cả các thông tin";
        return
    }
    if (!namee) {
        mess.style.color = "red"
        mess.innerHTML = "Không có tên đăng nhập kìa";
        return
    }
    if (!emaill) {
        mess.style.color = "red"
        mess.innerHTML = "Không có email đăng nhập kìa";
        return
    }
    if (!passwordd) {
        mess.style.color = "red"
        mess.innerHTML = "Không có mật khẩu đăng nhập kìa";
        return
    }
    if (!verPasswordd) {
        mess.style.color = "red"
        mess.innerHTML = "Không có xác thực mật khẩu đăng nhập kìa";
        return
    }

    let parts = emaill.split("@");

    if (parts[0].length <= 0) {
        console.log("Không có tên email đăng nhập kìa");
        mess.style.color = "red"
        mess.innerHTML = "Không có tên email đăng nhập kìa";
        return;
    }

    if (emaill.endsWith("@gmail.com")) {
        console.log("Email hợp lệ");
    } else {
        console.log("Email bất hợp lệ");
        mess.style.color = "red"
        mess.innerHTML = "Email sai đuôi rồi";
        return
    }

    mess.style.color = "black";
    mess.innerHTML = "Đang đăng ký...";

    fetch('/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username:namee, password:passwordd, verPassword:verPasswordd, email:emaill })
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
            console.error("Lỗi:", error);
            mess.style.color = "red";
            mess.innerHTML = "Đăng ký thất bại!";
        }
    })
}

function Login(){
    const namee = document.getElementById("name").value;
    const passwordd = document.getElementById("password").value;
    const mess = document.getElementById("message");

    if (!namee && !passwordd) {
        mess.style.color = "red"
        mess.innerHTML = "Phải nhập tất cả các thông tin";
        return
    }
    if (!namee) {
        mess.style.color = "red"
        mess.innerHTML = "Không có tên đăng nhập kìa";
        return
    }
    if (!passwordd) {
        mess.style.color = "red"
        mess.innerHTML = "Không có mật khẩu đăng nhập kìa";
        return
    }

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
            console.log("Trùng tài khoản hoặc có trục trặc rồi!")
            mess.style.color = "red";
            mess.innerHTML = "Đăng nhập thất bại!";
        }
    })
}

function ForgotPass(){
    const namee = document.getElementById("name").value;
    const emaill = document.getElementById("email").value;
    const mess = document.getElementById("message");

    if (!namee && !emaill) {
        mess.style.color = "red"
        mess.innerHTML = "Phải nhập tất cả các thông tin";
        return
    }
    if (!namee) {
        mess.style.color = "red"
        mess.innerHTML = "Không có tên đăng nhập kìa";
        return
    }
    if (!emaill) {
        mess.style.color = "red"
        mess.innerHTML = "Không có email đăng nhập kìa";
        return
    }

    let parts = emaill.split("@");

    if (parts[0].length <= 0) {
        console.log("Không có tên email đăng nhập kìa");
        mess.style.color = "red"
        mess.innerHTML = "Không có tên email đăng nhập kìa";
        return;
    }

    if (emaill.endsWith("@gmail.com")) {
        console.log("Email hợp lệ");
    } else {
        console.log("Email bất hợp lệ");
        mess.style.color = "red"
        mess.innerHTML = "Email sai đuôi rồi";
        return
    }

    mess.style.color = "black";
    mess.innerHTML = "Đang truy tìm tài khoản...";

    console.log("Username:", namee);
    console.log("Email:", emaill);

    fetch('/api/forgotPass', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username:namee, email:emaill })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success){
            mess.style.color = "green";
            mess.innerHTML = "Đã tìm thấy tài khoản! Đang gửi...";
        }else{
            mess.style.color = "red";
            mess.innerHTML = "Không tìm thấy tài khoản! Không thể gửi";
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