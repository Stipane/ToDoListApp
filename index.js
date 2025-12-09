import express from "express";

const app = express();
const port = 3000;
const list = [];
app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));

const date = new Date();
let day = date.getDate();
let month = date.getMonth() + 1;
let year = date.getFullYear();
let currentDate = `${day}-${month}-${year}`;

app.get("/", (req, res) => {
    res.render("index.ejs", {list, currentDate});
});

app.get("/work.ejs", (req, res) => {
    res.send("work.ejs", {list, currentDate});
});

app.post("/submit", function(req, res) {
    var item = req.body.task;
    list.push(item);
    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Listening on port ${port}.`);
});
