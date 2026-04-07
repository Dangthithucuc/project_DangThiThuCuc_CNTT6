const form = document.getElementById("registerForm");

let users = JSON.parse(localStorage.getItem("users")) || [];

function checkEmpty(value, errorElement, fieldName) {
    if (!value) {
        errorElement.textContent = `${fieldName} không được để trống`;
        errorElement.style.display = "block";
        return false;
    }
    return true;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const inputName1 = document.getElementById("name1");
    const inputName2 = document.getElementById("name2");
    const inputEmail = document.getElementById("email");
    const inputPass = document.getElementById("pass");
    const inputConfirm = document.getElementById("confirpass");

    const errName1 = document.getElementById("error-name1");
    const errName2 = document.getElementById("error-name2");
    const errEmail = document.getElementById("error-email");
    const errPass = document.getElementById("error-pass");
    const errConfirm = document.getElementById("error-confirpass");

    const successMessage = document.getElementById("success-message");

    const name1 = inputName1.value.trim();
    const name2 = inputName2.value.trim();
    const email = inputEmail.value.trim();
    const password = inputPass.value.trim();
    const confirmPassword = inputConfirm.value.trim();

    errName1.style.display = "none";
    errName2.style.display = "none";
    errEmail.style.display = "none";
    errPass.style.display = "none";
    errConfirm.style.display = "none";

    let isValid = true;

    if (!checkEmpty(name1, errName1, "Họ")) isValid = false;
    if (!checkEmpty(name2, errName2, "Tên")) isValid = false;
    if (!checkEmpty(email, errEmail, "Email")) isValid = false;
    if (!checkEmpty(password, errPass, "Mật khẩu")) isValid = false;
    if (!checkEmpty(confirmPassword, errConfirm, "Mật khẩu xác nhận")) isValid = false;

    if (email && !inputEmail.checkValidity()) {
        errEmail.textContent = "Email không hợp lệ";
        errEmail.style.display = "block";
        isValid = false;
    }

    const isExist = users.some(user => user.email === email);
    if (isExist) {
        errEmail.textContent = "Email đã tồn tại";
        errEmail.style.display = "block";
        isValid = false;
    }

    if (password && password.length < 6) {
        errPass.textContent = "Mật khẩu tối thiểu 6 ký tự";
        errPass.style.display = "block";
        isValid = false;
    }

    if (password && confirmPassword && password !== confirmPassword) {
        errConfirm.textContent = "Mật khẩu không trùng";
        errConfirm.style.display = "block";
        isValid = false;
    }

    if (isValid) {
        const newId = users.length > 0 
            ? users[users.length - 1].id + 1 
            : 1;
        const newUser = {
            id: newId,
            firstname: name1,
            lastname: name2,
            email: email,
            password: password
        };

        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        successMessage.textContent = "Đăng ký thành công!";
        successMessage.style.display = "block";

        setTimeout(() => {
            window.location.href = "../phần đăng nhập/login.html";
        }, 1500);
    }
});