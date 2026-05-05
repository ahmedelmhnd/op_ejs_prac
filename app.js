const express = require("express");
const path = require("node:path");
const assetsPath = path.join(__dirname, "public");
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(assetsPath));


const links = [
  { href: "/", text: "Home" },
  { href: "about", text: "About" },
];

const users = ["Rose", "Cake", "Biff"];

app.get("/", (req, res) => {
    res.render("index", { links: links, users: users});
});


// 2. START THE SERVER: Tells Express to listen on port 3000
app.listen(3000, () => {
  console.log("🚀 Server is up and running on http://localhost:3000");
});