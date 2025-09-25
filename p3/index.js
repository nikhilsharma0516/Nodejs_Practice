const express=require("express")
const {connect}=require("./view/connection");

const User = require("./models/user");

const route=require("./routes/user")

const logUpdate=require("./middleware/index")
connect("mongodb://127.0.0.1:27017/app")
const app= express();

app.listen("8000",()=>console.log("server started"))

app.use(express.urlencoded({ extended: false }));

app.use("/users",route)

