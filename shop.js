//هيجيب الكتب من ال API , و يحطها في ال div "books" اللي معرفاه في ال HTML
const API_URL = "https://6b0dcb7d895470b8a160ed42.mockapi.io/books";
const booksContainer = document.querySelector(".books");

async function loadBooks() {
  try {
    const res = await fetch(API_URL);
    const books = await res.json();

    const deletedBooks = JSON.parse(localStorage.getItem("deletedBooks")) || [];
    //مش هيعرض الكتب اللي اتمسحت 
    const visibleBooks = books.filter(book => !deletedBooks.includes(String(book.id)));

    booksContainer.innerHTML = "";

    visibleBooks.forEach(book => {
        //هنا عملت card ل الكتاب و ب ال api هيتعمل برده للباقي 
      const card = document.createElement("div");
      card.className = "card1";
      card.setAttribute("data-id", book.id);
      //ال data  هتتعرض بناءا على ال  id  لكل كتاب
      card.innerHTML = `
        <img src="${book.image}" alt="${book.title}">
        <h3>${book.title}</h3>
        <a href="book.html?id=${book.id}" class="details-btn">View Details</a>`;
      booksContainer.appendChild(card);
      //علشان يعمل الcard
    });

  } catch (error) {
    // ممكن هنا تحطوا صفحه للايرور و تكونوا مضبطينها ب الhtml&css
    console.log("Error:", error);
    booksContainer.innerHTML = "<p>Failed to load books</p>";
  }
}

loadBooks();
//علشان الكتب تظهر في الصفحه  

// copyright
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
  //هيجيب الكلام اللي مكتوب في جزء ال copyright و يعدل بس السنه حسب احنا في سنه كام
}
