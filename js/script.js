/* Muhammad Ahmad Ali | Roll No: 2601616 | BSSE-eve-A */

var studentName = "Muhammad Ahmad Ali";
var rollNo = "2601616";
console.log("Student:", studentName, "Roll:", rollNo);

function showWelcome() {
  document.getElementById("msg").innerHTML = "Welcome, " + studentName;
}

function checkAge() {
  var birthYear = prompt("Enter your birth year:");
  if (birthYear != null && birthYear !== "") {
    var age = 2026 - Number(birthYear);
    alert("Your age is: " + age);
  }
}

function checkForm() {
  var email = document.getElementById("email").value;
  var pass = document.getElementById("password").value;

  if (email === "" || pass.length < 6) {
    alert("Please enter email and password (at least 6 characters).");
    return false;
  }

  alert("Form valid!");
  return true;
}

$(document).ready(function () {
  $("#toggleBtn").click(function () {
    $("#box").toggle();
  });
});
