const admin_email = "bookstore@gmail.com";
const admain_password = "bookstore12*";

const login = document.getElementById("login");

login.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email == admin_email && password == admain_password) {
        localStorage.setItem("isadmin" , "true");
        window.location.href = "dashboard.html";
    } else {
        alert("Wrong email or password");
    }

});