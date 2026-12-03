// Delete
const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");
// علشان نعرف انهي كتاب هنجيب بياناته id هنجيب ال 

const container = document.getElementById("books");

async function loadBook() {
  try {
    const res = await fetch(`https://6b0dcb7d895470b8a160ed42.mockapi.io/books`);
   // id هنبحث ب ال
    const books = await res.json();
    const book = books.find(b=> String(b.id)===String(bookId));
    container.innerHTML = `
      <img src="${book.image}" alt="${book.title}">
      <div class="info">
      <h1>${book.title}</h1>
      <p class="author"><b>Author : </b>${book.author}</p>
      <p class="des"><b>Description : </b>${book.description}</p>
      <p class="category"><b>Category : </b>${book.category}</p>
      <p class="price"><b>Price : </b> ${book.price} EGP</p>
      <button class="buy-btn" onclick="window.location.href='checkout.html'">Buy It</button>
      </div>
    `;
// $ : علشان بتتغير كل ما الايدي يتغير
//  b : علشان الكلمه تكون اتقل ك لون
  } catch (error) {
    // زي ما قولتلكم بقي ابقوا اعملوا error page
    container.innerHTML = "<p>Book not found</p>";
  }
}

loadBook();

// -----------------------------------------Greeting--------------------------------------
const hour = new Date().getHours();
let greeting;
if(hour<12){
  greeting = "Good Morning";
}else if (hour<18){
  greeting = "Good Afternoon";
}else{
  greeting = "Good Night";
}
document.getElementById("greeting").textContent= greeting;

//------------------------------------------Copyright---------------------------------
document.getElementById("year").textContent = new Date().getFullYear();