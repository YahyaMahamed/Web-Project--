//Delete books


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
async function deleteBook(id) {
   await fetch(`${API_URL}/${id}`, { method: "DELETE" });
   loadBooks();
   async function deleteBook(id) {
      if(!confirm("DELETE?"))return;
      await fetch(`${API_URL}/${id}` , {method: "DELETE"});
         loadBooks();
   }
   
   //copyright
   document.getElementById("year").textContent = new Date().getFullYear();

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



 //  if (localStorage.getItem("isadmin") !== "true") {
 //     window.location.href = "login.html";
 //  }
   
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
logout.addEventListener("click", () => {
   localStorage.removeItem("isadmin");
   window.location.href = "index.html";
});
/*_______________________________________________________________________________________________*/ 
const API_U = "https://6b0dcb7d895470b8a160ed42.mockapi.io/users";
const tableContainer = document.querySelector(".table");

async function loadTable() {
  try {
    const res = await fetch(API_U);
    const table = await res.json();

    const deletedTable = JSON.parse(localStorage.getItem("deletedTable")) || [];
    //مش هيعرض الكتب اللي اتمسحت 
    const visibleTable = table.filter(table => !deletedTable.includes(String(table.id)));
    document.getElementById("usersCount").textContent=visibleTable.length;

    tableContainer.innerHTML = "";

    visibleTable.forEach(table => {
        //هنا عملت card ل الكتاب و ب ال api هيتعمل برده للباقي 
      const row = document.createElement("tr");
      row.setAttribute("data-id",table.id);
      
      //ال data  هتتعرض بناءا على ال  id  لكل كتاب
      row.innerHTML =`
        <td>${table.id}</td>
        <td>${table.name}</td>
        <td>${table.email}</td>
        <td><button class="delete-user">Delete</button></td>
        `;
      tableContainer.appendChild(row);
      //علشان يعمل الcard
    });

  } catch (error) {
    // ممكن هنا تحطوا صفحه للايرور و تكونوا مضبطينها ب الhtml&css
    console.log("Error:", error);
  }
}

loadTable();

tableContainer.addEventListener("click",async(e)=>{
   if (e.target.classList.contains("delete-user")){
      const row = e.target.closest("tr");
      const id = row.getAttribute("data-id");
      await fetch(`${API_U}/${id}`,{method:"DELETE"}
      );
      const deletedTable=JSON.parse(localStorage.getItem("deletedTable"))|| [];
      deletedTable.push(String(id));
      localStorage.setItem("deletedTable",JSON.stringify(deletedTable));
      row.remove();

      const count = document.getElementById("usersCount");
      count.textContent=Number(count.textContent)-1;
      }}
   )
   

