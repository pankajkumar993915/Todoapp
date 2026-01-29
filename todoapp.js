let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");
console.log(ul, inp);

btn.addEventListener("click", function () {
  let item = document.createElement("li");
  item.innerText = inp.value;

  let delbtn = document.createElement("button");
  delbtn.innerText = "delete";
  delbtn.classList.add("delete");
  delbtn.addEventListener("click", function () {
    item.remove();
  });
  item.appendChild(delbtn);
  ul.appendChild(item);
  inp.value = "";
});

let delbtns = document.querySelectorAll(".delete");
for (let delbtn of delbtns) {
  delbtn.addEventListener("click", function () {
    console.log("element deleted");
    let par = this.parentElement;
    console.log(par);
    par.remove();
  });
}
