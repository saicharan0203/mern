const form = document.getElementById("authForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const submitBtn = document.getElementById("submitBtn");
const statusEl = document.getElementById("formStatus");
const togglePasswordBtn = document.getElementById("togglePassword");

const rulesList = document.getElementById("passwordRules");
const ruleItems = {
  len: rulesList.querySelector('[data-rule="len"]'),
  lower: rulesList.querySelector('[data-rule="lower"]'),
  upper: rulesList.querySelector('[data-rule="upper"]'),
  num: rulesList.querySelector('[data-rule="num"]'),
  special: rulesList.querySelector('[data-rule="special"]'),
};

function isValidEmail(value) {
  const v = value.trim();
  if (!v) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

function passwordChecks(value) {
  return {
    len: value.length >= 8,
    lower: /[a-z]/.test(value),
    upper: /[A-Z]/.test(value),
    num: /\d/.test(value),
    special: /[^A-Za-z0-9]/.test(value),
  };
}

function setRuleState(el, ok) {
  el.classList.toggle("ok", ok);
  el.classList.toggle("bad", !ok);
}

function validateEmail(showMessage) {
  const ok = isValidEmail(emailInput.value);
  if (!showMessage) { 
    console.log("showMessage is false");

    emailError.textContent = "";
    return ok;
  }

  emailError.textContent = ok ? "" : "Enter a valid email address.";
  return ok;
}

function validatePassword(showMessage) {
  const checks = passwordChecks(passwordInput.value);
  Object.entries(checks).forEach(([key, ok]) => setRuleState(ruleItems[key], ok));

  const okAll = Object.values(checks).every(Boolean);

  if (!showMessage) {
    passwordError.textContent = "";
    return okAll;
  }

  passwordError.textContent = okAll ? "" : "Password does not meet all rules.";
  return okAll;
}

function validateAll({ showMessages }) {
  const emailOk = validateEmail(showMessages);
  const passOk = validatePassword(showMessages);
  const ok = emailOk && passOk;

  submitBtn.disabled = !ok;
  if (!showMessages) statusEl.textContent = "";
  return ok;
}

emailInput.addEventListener("input", () => validateAll({ showMessages: false }));
passwordInput.addEventListener("input", () => validateAll({ showMessages: false }));

emailInput.addEventListener("blur", () => validateEmail(true));
passwordInput.addEventListener("blur", () => validatePassword(true));

togglePasswordBtn.addEventListener("click", () => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  togglePasswordBtn.textContent = showing ? "Show" : "Hide";
  togglePasswordBtn.setAttribute("aria-pressed", String(!showing));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const ok = validateAll({ showMessages: true });
  statusEl.textContent = ok ? "Success! Email and password look valid." : "Fix the errors above.";
});

// initial state
// function factory(name,age,color,country){
// this.name = name;
// this.age = age;
// this.color = color;
// this.country = country;
// }
// function getInfo(text){
//   let h1=document.createElement("h1")
//   h1.textContent = text;
//   h1.style.color = this.color;
//   document.body.appendChild(h1);
// }
// factory.prototype.getInfo = getInfo;
// factory.prototype.company = "Pencil Factory";
// let pencil1 = new factory("Pencil","10","red","USA");
// let pencil2 = new factory("Pencil","10","blue","USA");
// // pencil2.getInfo("Pencil 2");

class User{
   constructor(name,age,color,country){
    this.name = name;
    this.age = age;
    this.color = color;
    this.country = country;
   }
   write(text){
    let h1=document.createElement("h1")
    h1.textContent = `${this.name} is writing ${text}`;
    document.body.appendChild(h1);
   }
}
class Admin extends User{
  constructor(name,age,color,country){
    super(name,age,color,country);
    this.role = "admin";
  }
  remove(){
    let h1 = document.querySelector("h1");
    h1.remove();
  }
}
let u1 = new User("John",20,"red","USA");
let a1 = new Admin("Admin",30,"blue","USA");

u1.write("Hello");
a1.write("Hello");
u1.write("bye");
a1.write("superb");
a1.remove();

let arr = [1,2,3,4,5];
function mymap(arr,callback){
  let result = [];
  for(let i = 0; i < arr.length; i++){
    result.push(callback(arr[i]));
  }
  return result;
}
let ans = mymap(arr,function(vak){
  return vak * 2;
})