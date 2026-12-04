const API_Users_URL = "https://6b0dcb7d895470b8a160ed42.mockapi.io/users";
const signupform = document.getElementById("signup");

signupform.addEventListener("submit", async function (e) {
    e.preventDefault();
    console.log("clicked");

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const number = document.getElementById("number").value;

    const newUser = {
        username: username,
        email: email,
        password: password,
        number: number
    }


    await fetch(API_Users_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser)
   });

   signupform.reset();
    window.location.href = "index.html";

    loadUsers();

});
