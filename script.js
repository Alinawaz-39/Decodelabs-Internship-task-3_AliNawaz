  // Greeting
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if(hour < 12){
greeting.innerText = "🌞 Good Morning!";
}
else if(hour < 18){
greeting.innerText = "☀️ Good Afternoon!";
}
else{
greeting.innerText = "🌙 Good Evening!";
}

// Quotes  
 
const quotes = [
"Success starts with consistency.",
"Dream big, work hard.",
"Every expert was once a beginner.",
"Coding is today's superpower.",
"Small progress is still progress.",
"Believe in yourself and all is possible.",
"Hard work beats talent.",
"Stay hungry, stay foolish.",
"Your limitation—it’s only your imagination.",
"Push yourself, because no one else will do it."
];

// COLORS  
 
const colors = [
"#1e293b",
"#7c3aed",
"#0f766e",
"#dc2626",
"#2563eb",
"#f59e0b",
"#16a34a",
"#db2777",
"#0ea5e9"
];

// Visitor Counter (ONLY ON SUBMIT)
 
let visitors = localStorage.getItem("visitors");

if(visitors === null){
visitors = 0;
}

document.getElementById("counter").innerText = visitors;

// Show Name + UPDATE EVERYTHING
 
function showName(){

let name = document.getElementById("username").value;

if(name === ""){
alert("Please enter your name!");
return;
}

// update visitor counter ONLY on submit
visitors = parseInt(visitors) + 1;
localStorage.setItem("visitors", visitors);
document.getElementById("counter").innerText = visitors;

// show name
document.getElementById("displayName").innerHTML =
"Welcome, <strong>" + name + "</strong>!";

// auto change quote on submit
generateQuote();
}

// Generate Quote (BUTTON + AUTO)
 
function generateQuote(){

let random = Math.floor(Math.random() * quotes.length);
document.getElementById("quote").innerText = quotes[random];
}

// Change Background  
function changeColor(){

let randomColor = colors[Math.floor(Math.random() * colors.length)];
document.body.style.background = randomColor;
}

// Dark Mode
function toggleTheme(){
document.body.classList.toggle("light-mode");
}