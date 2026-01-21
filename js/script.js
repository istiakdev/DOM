let text = document.getElementById("text");
let btn = document.getElementById("btn");
btn.addEventListener("click", function name() {
  text.style.color = "red";
});

btnTwo.addEventListener("click", function name(params) {
    text.style.color = "black";
})

let light = document.getElementById("light");
light.addEventListener("click", function () {
  document.body.style.background = "#f8f6f0";
  document.body.style.color = "black";
  student.style.color = "lime";
});

let dark = document.getElementById("dark");
let student = document.getElementById("student");
dark.addEventListener("click", function () {
  document.body.style.background = "#2C3E50";
  document.body.style.color = "white";
  student.style.color = "yellow";
});

let defoult = document.getElementById("defoult");
defoult.addEventListener("click", function () {
  document.body.style.background = "white";
  document.body.style.color = "black";
  student.style.color = "black";
//   text.style.color = "black";
});

function white(params) {
  document.body.style.background = "#f8f6f0";
  document.body.style.color = "black";
  student.style.color = "lime";
}

function black(params) {
  document.body.style.background = "#2C3E50";
  document.body.style.color = "white";
  student.style.color = "yellow";
}

function defaul(params) {
  document.body.style.background = "white";
  document.body.style.color = "black";
  student.style.color = "black";
//   text.style.color = "black";
}
