const express=require('express')
const mongoose=require("mongoose");
const { checkToken } = require('./middleware');

require('dotenv').config();

const app=express()

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

console.log(process.env.mytoken)
// mongoose.connect("mongodb://127.0.0.1:27017/app").then(()=>console.log("DB Connected")).catch((error)=> console.log(error ))

// const newDb=mongoose.Schema({
//     name:{
//         type:String,
//         required:true
//     },
//     lastName:{
//         type:String
//     }
// 
app.listen(process.env.port,()=> console.log("server running on port ",process.env.port));

app.get("/",checkToken,(req,res)=>{
    res.send("Hello World To home page")
})

app.get("/about/:id",(req,res)=>{
    res.send("Hello World To about page "+req.params.id)
})
app.post("/login",(req,res)=>{
    // console.log(req.body)
    res.status(200).send({
        message:"login api",
        data:req.body,
        queryData:req.query
    })
})
