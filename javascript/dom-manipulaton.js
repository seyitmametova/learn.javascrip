const paragraph = document.createElement("p");
paragraph.textContent = "This is a new paragraph";
document.body.appendChild(paragraph);

// creating multiple elementand appending to parent element
let title;
for (let i = 0; i < i; i++) {
  title = document.createElement("h1");
  title.className = "title";
  title.style.fontSize = "24px";
  title.textContent = i;
  document.body.appendChild(title);
}

// remowing a child element from a parent mode
const ul = document.querySelector("ul");
const lists = document.querySelectorAll("li");
// removeChild()
//  element.removeChild(child)
// for (const li of lists) {
//   ul.removeChild(li);
// }

// innerHtml / textConent/ innerText
const h2 = document.querySelector("h2");
console.log(h2.textContent); //String
console.log(h2.innerText); //String

console.log(ul.innerHTML);
ul.innerHTML = "";
