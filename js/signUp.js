let exampleInputEmail = document.getElementById("exampleInputEmail");
let exampleInputPassword = document.getElementById("exampleInputPassword");
let exampleInputName = document.getElementById("exampleInputName");
let validateBtn = document.getElementById("validateBtn");
let alertMsg = document.getElementById("alertMsg");

function validateName() {
  var regex = /^([A-Z][a-z]{2,20})(\s[A-Z][a-z]{2,20})*$/;

  // var alertMsg = document.getElementById("alertMsg");

  if (regex.test(exampleInputName.value)) {
    exampleInputName.classList.remove("is-invalid");
    exampleInputName.classList.add("is-valid");

    // alertMsg.classList.add("d-none");

    return true;
  } else {
    exampleInputName.classList.remove("is-valid");
    exampleInputName.classList.add("is-invalid");

    // alertMsg.classList.remove("d-none");

    return false;
  }
}

function validateEmail() {
  let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // var alertMsg = document.getElementById("alertMsg");

  if (regex.test(exampleInputEmail.value)) {
    exampleInputEmail.classList.remove("is-invalid");
    exampleInputEmail.classList.add("is-valid");

    // alertMsg.classList.add("d-none");

    return true;
  } else {
    exampleInputEmail.classList.remove("is-valid");
    exampleInputEmail.classList.add("is-invalid");

    // alertMsg.classList.remove("d-none");

    return false;
  }
}

function validatePassword() {
  var regex = /^[a-zA-Z0-9!@#$%^&*]{6,16}$/;

  // var alertMsg = document.getElementById("alertMsg");

  if (regex.test(exampleInputPassword.value)) {
    exampleInputPassword.classList.remove("is-invalid");
    exampleInputPassword.classList.add("is-valid");

    // alertMsg.classList.add("d-none");

    return true;
  } else {
    exampleInputPassword.classList.remove("is-valid");
    exampleInputPassword.classList.add("is-invalid");

    // alertMsg.classList.remove("d-none");

    return false;
  }
}

function validateForm() {
  alertMsg.classList.remove("d-none");

  if (validateEmail() && validateName() && validatePassword()) {
    alertMsg.textContent = "Sign Up Successful";
    alertMsg.classList.remove("text-danger");
    alertMsg.classList.add("text-success");

    saveUser();
    return true;
  } else {
    alertMsg.textContent = "Please fill all fields correctly!";
    alertMsg.classList.remove("text-success");
    alertMsg.classList.add("text-danger");
    return false;
  }
}

function saveUser() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = {
    name: exampleInputName.value,
    email: exampleInputEmail.value,
    password: exampleInputPassword.value,
  };

  let exists = users.some((u) => u.email === user.email);
  if (exists) {
    alertMsg.textContent = "Email already exists!";
    alertMsg.classList.remove("text-success");
    alertMsg.classList.add("text-warning");
    return;
  }

  users.push(user);

  localStorage.setItem("users", JSON.stringify(users));

  localStorage.setItem("user", JSON.stringify(user));
}

validateBtn.addEventListener("click", function (e) {
  e.preventDefault();
  validateForm();
});
