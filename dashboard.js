//Delete books
const API_URL = "https://6b0dcb7d895470b8a160ed42.mockapi.io/books";
const booksBody = document.getElementById("booksBody");
const form = document.getElementById("addBookForm");
async function loadBooks() {
   const res = await fetch(API_URL);
   const books = await res.json();
   //تغير ال total books
   document.getElementById("booksCount").textContent = books.length;
   booksBody.innerHTML = books.map(b => `
        <tr>
             <td>${b.id}</td>
             <td>${b.title}</td>
             <td>${b.author}</td>
             <td>${b.price}</td>
             <td>
                <button class="delete-btn" onclick="deleteBook('${b.id}')">Delete</button>
             </td>
             </tr>`).join("");
}
loadBooks();

//------------------------------------------copyright-------------------------------------
document.getElementById("year").textContent = new Date().getFullYear();

//----------------------------------------Delete Users----------------------------------
const USERS_URL = "https://6b0dcb7d895470b8a160ed42.mockapi.io/users";
const usersBody = document.getElementById("usersBody");
async function loadUsers() {
   const res = await fetch(USERS_URL);
   const users = await res.json();
   //تغير ال total users
   document.getElementById("usersCount").textContent = users.length;
   usersBody.innerHTML = users.map(u => `
        <tr>
             <td>${u.name}</td>
             <td>${u.email}</td>
             <td>${u.phone}</td>
             <td>${u.password}</td>
             <td>${u.id}</td>
             <td>
                <button class="delete-btn" onclick="deleteUser('${u.id}')">Delete</button>
             </td>
             </tr>`).join("");
}
async function deleteUser(id) {
   if(!confirm("DELETE?"))return;
   await fetch(`${USERS_URL}/${id}`,{method: "DELETE"});
   loadUsers(); 
}
loadUsers();



