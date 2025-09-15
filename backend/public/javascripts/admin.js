let sideBar = document.querySelector(".sidebar");
let smallSideBar = document.querySelector(".small-sideBar");
let xmark = document.querySelector(".xmark");

smallSideBar.addEventListener("clicked", (evt) =>{
	sideBar.classList.toggle("left-display");
});
xmark.addEventListener("clicked", (evt) =>{
	sideBar.classList.toggle("left-display");
});