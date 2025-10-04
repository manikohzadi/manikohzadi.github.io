// script.js

const myBox = document.getElementById("myBox");
const myBtn = document.getElementById("myBtn");


myBtn.addEventListener("click", () => {
    const newText = window.prompt("What would you like for the new text content:").trim()
    myBox.textContent = newText
})