function validateForm() {

    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();
    let error = document.getElementById("error-msg");

    error.innerHTML = "";

    if (user === "" || pass === "") {
        error.innerHTML = "Please fill all fields!";
        return false;
    }

    if (!user.match(/^[a-zA-Z0-9 ]+$/)) {
        error.innerHTML = "Only letters and numbers allowed!";
        return false;
    }

    if (pass.length < 4) {
        error.innerHTML = "Password must be at least 4 characters!";
        return false;
    }

    alert("Login Successful ✅");
    return true;
}