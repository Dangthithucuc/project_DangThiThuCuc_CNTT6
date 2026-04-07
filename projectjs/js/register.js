const form  = document.getElementById("registerForm");
     let users = JSON.parse(localStorage.getItem("users")) || [];
        function checkEmpty( value, errorElement, fieldName) {
            if (!value ) {
                errorElement.textContent = `${fieldName} không được để trống`;
                errorElement.style.display = " block";
                return false;
            }
            return true;
        }
             form.addEventListener("submit", function(e)) {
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
    
             }