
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
   async function deleteBook(id) {
      await fetch(`${API_URL}/${id}` , {method: "DELETE"});
         loadBooks();
   }
   
   //copyright
   document.getElementById("year").textContent = new Date().getFullYear();

   if (localStorage.getItem("isadmin") !== "true") {
      window.location.href = "login.html";
   }
   
   form.addEventListener("submit", async function (e) {
      e.preventDefault();
      
      const title = document.getElementById("title").value;
      const img = document.getElementById("img").value;
      const author = document.getElementById("author").value;
  const category = document.getElementById("category").value;
  const price = document.getElementById("price").value;
  const quantity = document.getElementById("quantity").value;
  
  const newBook = {
    title: title,
    img: img,
    author: author,
    category: category,
    price: price,
    quantity: quantity
   }
   
   await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newBook)
   });
   
   form.reset();
   loadBooks();
   
});

const logout = document.getElementById("logout");
logout.addEventListener("click" ,()=>{
   localStorage.removeItem("isadmin");
window.location.href = "index.html";
});
