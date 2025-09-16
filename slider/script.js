const threedot=document.querySelector(".three-dot");
const container=document.querySelector(".container");
const cut=document.querySelector(".cut");

// threedot.addEventListener("click",()=>{
//     container.style.transition = "width 0.5s ease"; 
//     container.style.width="50vw";
// })
// cut.addEventListener("click",()=>{
//     container.style.width="0";
// })
threedot.addEventListener("click", () => {
    container.style.transition = "width 1s ease, background-color 1s ease";  // Smooth width and background-color transitions
    container.style.width = "50vw";
    container.style.backgroundColor = "rgba(0, 150, 136, 0.8)"; // Change background color smoothly
    container.style.transform = "rotate(360deg)"; // Rotate container
});

cut.addEventListener("click", () => {
    container.style.transition = "width 1s ease, background-color 1s ease";  // Smooth width and background-color transitions
    container.style.width = "0";
    container.style.backgroundColor = "rgba(255, 82, 82, 0.8)"; // Change background color smoothly
    container.style.transform = "rotate(-360deg)"; // Rotate container back
});