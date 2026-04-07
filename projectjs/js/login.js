// let users = JSON.parse(localStorage.getItem("users")) || [];
//     const emailInput = document.getElementById("email");
//     const passwordInput = document.getElementById("password");
//     const loginBtn = document.getElementById("loginBtn");
//     const errorText = document.getElementById("error");
//     loginBtn.addEventListener("click", function() {
//         const email = emailInput.value.trim();
//         const password = passwordInput.value.trim();
//         if (email === "") {
//             errorText
//         } 
//     })
    
let users = JSON.parse(localStorage.getItem("users")) || [];

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const errorText = document.getElementById("error");

loginBtn.addEventListener("click", function () {
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (email === "") {
        errorText.innerText = "Email không được để trống";
        return;
    }

    if (password === "") {
        errorText.innerText = "Mật khẩu không được để trống";
        return;
    }

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        errorText.innerText = "Email hoặc Mật khẩu không đúng";
        return;
    }

    errorText.innerText = "";

    if (user.id === 3) {
        window.location.href = "../phần admin/user.html";
    } else {
        window.location.href = "../homepage/homepage.html";
    }
});
    