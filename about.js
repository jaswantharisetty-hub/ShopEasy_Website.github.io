function handleSubmit(event){
    event.preventDefault(); // stop page refresh

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // Validation
    if(name === "" || email === "" || message === ""){
        alert("Please fill all fields ❌");
        return;
    }

    if (!name.match(/^[a-zA-Z0-9 ]+$/)) {
        alert("Invalid username! (Only letters and numbers allowed)");
        return;
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        alert("Invalid email address!");
        return;
    }

    alert("Message sent successfully ✅");

    // Clear form
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
}