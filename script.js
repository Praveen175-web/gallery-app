function checkLogin() {
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    // correct login details
    if (user === "admin" && pass === "1234") {
        window.location.href = "indexgal.html"; // go to next page
        return false;
    } else {
        alert("Invalid Username or Password ❌");
        return false;
    }
}

