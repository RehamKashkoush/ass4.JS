document.addEventListener("DOMContentLoaded", () => {
  const welcome = document.getElementById("welcomeMsg");
  const logoutBtn = document.getElementById("logoutBtn");

  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (savedUser && savedUser.name) {
    welcome.textContent = "Welcome " + savedUser.name;
  } else {
    welcome.textContent = "Welcome Home";
  }

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.href = "../html/signIn.html";
  });
});
