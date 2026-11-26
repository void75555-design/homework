var username = prompt("Enter your username:");
var password = prompt("Enter your password:");
var age = prompt("Enter your age:");

if (username === "admin" && password === "12345678") {
  if (age > 17) {
    console.log("Welcome to the system");
  } else {
    console.log("You are too young");
  }
} else {
  console.log("Wrong login or password");
}