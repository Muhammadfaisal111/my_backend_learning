const express = require("express");
const app = express();
const db = require("./config/db");
const userModel = require("./models/user");
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.get("/", (req, res) => {
  res.render("index");
});
app.post("/get-form-data", (req, res) => {
  const data = req.body;
  console.log(data);
  res.send("data received");
});
app.get("/request", (req, res) => {
  res.render("request");
});
app.post("/request", async (req, res) => {
  const { username, email, password } = req.body;
  const newUser = await userModel.create({
    username: username,
    email: email,
    password: password,
  });
  res.send(newUser);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
