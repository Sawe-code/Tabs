const paragraphs = [
  "Learning web development becomes more enjoyable when you build small interactive projects. Simple features like buttons, counters, and dynamic text help you understand how HTML, CSS, and JavaScript work together.",

  "JavaScript allows your web pages to respond to user actions in real time. By listening for clicks and updating content dynamically, you can create interfaces that feel fast, modern, and engaging.",

  "Good structure in HTML makes styling and scripting much easier. When elements are well organized and named clearly, your code becomes more readable and easier to maintain as the project grows.",

  "Practicing with real projects builds confidence and problem-solving skills. Each small challenge you solve improves your understanding and prepares you for more complex applications.",

  "Consistency in design and logic is key to creating user-friendly applications. Clear layouts, meaningful text, and responsive behavior make your projects stand out.",
];

let count = 0;
let currentParagraphIndex = document.querySelector(".Paragraphs-amount");
currentParagraphIndex.innerText = count;

document.addEventListener("DOMContentLoaded", function () {
  document.querySelector(".dropUp").onclick = handleDropUp;
  document.querySelector(".dropdown").onclick = handleDropDown;
  document.querySelector(".generate").onclick = handleGenerate;
});

function handleDropUp() {
  if (count < paragraphs.length) {
    count++;
    currentParagraphIndex.innerText = count;
  }
}
function handleDropDown() {
  if (count > 0) {
    count--;
    currentParagraphIndex.innerText = count;
  }
}

function handleGenerate() {
  let html = "";

  for (let i = 0; i < count; i++) {
    let result = paragraphs[i];
    html += `<p class="paragraph">${result}</p>`;
  }
  document.querySelector(".output").innerHTML = html;
}
