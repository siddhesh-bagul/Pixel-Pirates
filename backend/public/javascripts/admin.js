let sideBar = document.querySelector(".sidebar");
let smallSideBar = document.querySelector(".small-sidebar");
let xmark = document.querySelector(".fa-xmark");

smallSideBar.addEventListener("click", (evt) =>{
	console.log("clicked");
	sideBar.classList.toggle("left-display");
});
xmark.addEventListener("click", (evt) =>{
	sideBar.classList.toggle("left-display");
});