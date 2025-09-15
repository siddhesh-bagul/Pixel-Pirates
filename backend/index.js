const express = require("express");
const app = express();
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"/views"));

app.use(express.static(path.join(__dirname, "public")));
let port = 8080;

app.listen(port, () =>{
	console.log("port is listeining");
});

app.get("/", (req,res) => {
	
	res.render("home.ejs");
});

app.get("/login/admin", (req, res) => {
	let name = "siddhesh";
	res.render("admin.ejs",{name:name});
});