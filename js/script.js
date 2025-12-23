function login(){
let user = document.getElementById("username").value;

if(user.toLowerCase() === "admin"){
  window.location.href = "admin-dashboard.html";
}else{
  window.location.href = "client-dashboard.html";
}
}
