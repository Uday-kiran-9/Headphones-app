const loginForm = document.getElementById("loginForm");

// Redirect immediately if already logged in
const user = JSON.parse(localStorage.getItem("sonicUser"));
if(user && user.loggedIn){
  window.location.href = "../HomePage/index.html";
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if(!email || !password){
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem("sonicUser", JSON.stringify({
    email,
    loggedIn:true
  }));

  window.location.href = "../HomePage/index.html";
});