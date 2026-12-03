const form = document.getElementById("orderform");
const sucmsg = document.getElementById("sucmsg");
form.addEventListener("submit",function(e){
    e.preventDefault();
    sucmsg.style.display="block";
    form.reset();
})