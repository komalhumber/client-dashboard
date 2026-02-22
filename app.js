const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();


// DATABASE CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/northstar")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));


// VIEW ENGINE
app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));


// ROUTES
const clientRoutes = require("./lab5/routes/clientRoutes");
app.use("/", clientRoutes);


// SERVER
app.listen(3000, ()=>{
console.log("Server running on http://localhost:3000");
});