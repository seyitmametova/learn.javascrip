const divContainer = document.querySelector(".container");
divContainer.style.display = "gird";
divContainer.style.girdTemplateColums = "repeat(6, 1fr)";
divContainer.style.gap = "8px";

let span;
for (let i = 0; i < 102; i++) {
  span = document.createElement("span");
  span.innerText = i;
  divContainer.appendChild(span);
  span.style.fontSize = "32px";
  span.style.padding = "16px";
  span.style.color = "white";
  span.style.textAlign = "center";
  span.style.backgroundColor = "green";
  span.style.backgroundColor = isPrimeEvenOddNumber(i);
}

function isPrimeEvenOddNumber(number) {
  // retrun"green"|"yellow"|"red"

  if (number < 2) {
    // ternary operator
    return number % 2 === 0 ? "green" : "grenn";
  }
  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      return number % 2 === 0 ? "green" : "yellow";
    }
  }
  return "red";
}
