const countiresWrapper = document.querySelector(".countries-wrapper");
countiresWrapper.style.display = "gird";
countiresWrapper.style.girdTemplateColumns = "repeat(6, 1fr)";
countiresWrapper.style.gap = "10px";
countiresWrapper.style.padding = "10px";
countiresWrapper.style.borderRadius = "10px";
let div;
for (const country of countries) {
  div = document.createElement("div");

  countiresWrapper.appendChild(div);
  div.style.fontSize = "16px";
  div.style.padding = "10px";
  div.style.backgroundColor = "lightgray";
  div.style.borderRadius = "6px";
}
