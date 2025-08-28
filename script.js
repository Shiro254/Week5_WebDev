// Part 1: Variables + Conditionals
let userName = "Student"; 
let isLoggedIn = false;

document.getElementById("checkBtn").addEventListener("click", () => {
  let input = document.getElementById("userInput").value;

  if (input === "") {
    document.getElementById("message").textContent = "Please enter something!";
  } else {
    document.getElementById("message").textContent = "You typed: " + input;
  }
});

// Part 2: Functions
function greetUser(name) {
  return "Hello, " + name + "!";
}
function calculateSquare(num) {
  return num * num;
}

console.log(greetUser("Alice"));        // Example call
console.log(calculateSquare(5));        // Example call

// Part 3: Loops
document.getElementById("loopBtn").addEventListener("click", () => {
  let numberList = document.getElementById("numberList");
  numberList.innerHTML = ""; // clear list

  for (let i = 1; i <= 5; i++) {
    let li = document.createElement("li");
    li.textContent = "Number: " + i;
    numberList.appendChild(li);
  }
});

// Another loop example
let fruits = ["Apple", "Banana", "Mango"];
fruits.forEach(fruit => console.log("Fruit: " + fruit));

// Part 4: DOM Manipulation
document.getElementById("domBtn").addEventListener("click", () => {
  document.body.style.backgroundColor = "lightblue"; // Change style
  document.querySelector("h1").textContent = "DOM Updated!"; // Change text
  let newPara = document.createElement("p");
  newPara.textContent = "This paragraph was added dynamically!";
  document.body.appendChild(newPara);
});
