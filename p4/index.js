const express=require("express")
const {connectDb}=require("./view/connection")
const User=require("./models/user")
const  router  = require("./routes/route")

const app=express()

app.listen("8000",()=>console.log("server started at port 8000"))
connectDb("mongodb://127.0.0.1:27017/app")


app.use("/users",router)