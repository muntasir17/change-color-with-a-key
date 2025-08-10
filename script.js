let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});

let keyName = document.querySelector(".keyName");
let keycode = document.querySelector(".keycode");
let body = document.querySelector("body")
document.addEventListener("keydown",(e)=>{
keyName.innerHTML = `Key : ${e.key}`;
keycode.innerHTML = `Key : ${e.code}`;
  if (e.key === "b") {
    document.body.style.backgroundColor = "black";
  }
  else if (e.key === "r") {
    document.body.style.backgroundColor = "red";
  }
  else if (e.key === "g") {
    document.body.style.backgroundColor = "green";
  }
  else if (e.key === "y") {
    document.body.style.backgroundColor = "yellow";
  }
  else if (e.key === "p") {
    document.body.style.backgroundColor = "purple";
  }
  else if (e.key === "w") {
    document.body.style.backgroundColor = "white";
  }
  else if (e.key === "o") {
    document.body.style.backgroundColor = "orange";
  }
  else if (e.key === "c") {
    document.body.style.backgroundColor = "cyan";
  }
  else if (e.key === "m") {
    document.body.style.backgroundColor = "magenta";
  }
  else if (e.key === "s") {
    document.body.style.backgroundColor = "silver";
  }
});




