let signInEmail = document.getElementById("signInEmail");
let signInPassword = document.getElementById("signInPassword");
let signInBtn = document.getElementById("signInBtn");
let signInMsg = document.getElementById("signInMsg");

function validateEmail() {
  let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (regex.test(signInEmail.value)) {
    signInEmail.classList.remove("is-invalid");
    signInEmail.classList.add("is-valid");

    return true;
  } else {
    signInEmail.classList.remove("is-valid");
    signInEmail.classList.add("is-invalid");

    return false;
  }
}

function validatePassword() {
  var regex = /^[a-zA-Z0-9!@#$%^&*]{6,16}$/;

  if (regex.test(signInPassword.value)) {
    signInPassword.classList.remove("is-invalid");
    signInPassword.classList.add("is-valid");

    return true;
  } else {
    signInPassword.classList.remove("is-valid");
    signInPassword.classList.add("is-invalid");

    return false;
  }
}

function signIn() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  let email = signInEmail.value.trim();
  let password = signInPassword.value.trim();

  let userFound = users.find(
    (u) => u.email === email && u.password === password
  );

  if (userFound) {
    localStorage.setItem("user", JSON.stringify(userFound));

    signInMsg.textContent = "Login successful! Redirecting...";
    signInMsg.classList.remove("text-danger");
    signInMsg.classList.add("text-success");

    setTimeout(() => {
      window.location.href = "../html/hoom.html";
    }, 1500);
  } else {
    signInMsg.textContent = "Invalid email or password!";
    signInMsg.classList.remove("text-success");
    signInMsg.classList.add("text-danger");
  }
}

signInBtn.addEventListener("click", function (e) {
  e.preventDefault();
  signIn();
});
