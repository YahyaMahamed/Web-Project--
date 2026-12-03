if (localStorage.getItem("isadmin") !== "true") {
   window.location.href = "login.html";
}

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

//copyright
document.getElementById("year").textContent = new Date().getFullYear();
