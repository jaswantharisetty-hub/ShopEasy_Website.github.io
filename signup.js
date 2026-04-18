function validateForm() {
    let user = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("password").value.trim();
    let confirmPass = document.getElementById("confirmPassword").value.trim();
    let error = document.getElementById("error-msg");

    error.innerHTML = "";

    if (user === "" || email === "" || pass === "" || confirmPass === "") {
        error.innerHTML = "Please fill all fields!";
        return false;
    }

   
    if (!user.match(/^[a-zA-Z0-9 ]+$/)) {
        error.innerHTML = "Invalid username! (Only letters and numbers allowed)";
        return false;
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        error.innerHTML = "Invalid email address!";
        return false;
    }

    if (pass.length < 4) {
        error.innerHTML = "Password must be at least 4 characters!";
        return false;
    }

   
    if (pass !== confirmPass) {
        error.innerHTML = "Passwords do not match!";
        return false;
    }

    alert("Signup Successful!");
    return true;
}
