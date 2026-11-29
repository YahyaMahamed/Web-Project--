const deleted = JSON.parse(localStorage.getItem("deletedBooks")) || [];
document.querySelectorAll("[data-id]").forEach(function(card) {
    if(deleted.includes(card.dataset.id)) card.remove();
    
});

//-------------------------------------Copyright year----------------------------------//
const yearEl = document.getElementById("year");
if(yearEl){
    yearEl.textContent = new Date().getFullYear();
}
