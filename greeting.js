/* eslint-env browser */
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
