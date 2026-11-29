//---------------------------------------Delete--------------------------------------//
localStorage.removeItem("deletedBooks");
function deleteBook(btn) {
    if(confirm("Delete this book?")){
        const row= btn.closest("tr");
        const id = row.cells[0].textContent.trim();
        const deleted = JSON.parse(localStorage.getItem("deletedBooks")) || [];
        deleted.push(id);
        localStorage.setItem("deletedBooks", JSON.stringify(deleted)) 
        row.remove();
        updateCounts();
    }
}

function deleteUser(btn) {
    if(confirm("Delete this User?")){
        btn.closest("tr").remove();
        updateCounts();
    }
}

function updateCounts(){
    document.getElementById("booksCount").textContent =
    document.querySelectorAll(".book-table tbody tr").length;
    document.getElementById("usersCount").textContent =
    document.querySelectorAll(".manage table tr:not(:first-child)").length;
}

//-------------------------------------Copyright year----------------------------------//
const yearEl = document.getElementById("year");
if(yearEl){
    yearEl.textContent = new Date().getFullYear();
}


//------------------------------------------Greeting------------------------------------//
const greetingEl = document.getElementById("greeting");
if(greetingEl){
    const hour = new Date().getHours();
    let greeting;
    if(hour<12){
        greeting = "Good morning";
    }else if (hour<18){
        greeting = "Good afternoon";
    }else{
        greeting = "Good evening";
    }
    greetingEl.textContent = greeting;
}