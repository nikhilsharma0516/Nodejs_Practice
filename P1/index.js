const express = require("express");
const app = express();
const fs = require("fs");
const mongoose=require('mongoose')
const ab = require("./MOCK_DATA.json");
const { json } = require("stream/consumers");
const { type } = require("os");
const { error } = require("console");
const port = 8000;

// database connection

mongoose.connect('mongodb://127.0.0.1:27017/app')
  .then(() => console.log("MongoDB connected successfully"))
  .catch(err => console.error("Connection error:", err));
const userSchema=new mongoose.Schema({
  first_name:{
    type:String,
    required:true
  },
  last_name:{
    type:String
  },
  email:{
    type:String,
    required:true,
    unique:true
  },
  gender:{
    type:String
  }
})

const Users=mongoose.model('users',userSchema)

app.use(express.urlencoded({ extended: false }));

app.use((req,res,next)=>{
  req.username="Nikku1506"
  fs.appendFile('log.txt',`\n ${Date()} ${req.method} ${req.path}`, (err,data)=>{
    next()
  })
  console.log("first middleware");
  next();
})

app.use((req,res,next)=>{
  console.log("Second middleware and data from first middleware is",req.username);
  next();
})
app.listen(port, () => {
  console.log(`server is running at http://localhost:${port}`);
});
app.get("/users", (req, res) => {
  const html = `
    <ul>
        ${ab.map((user) => `<li>${user.first_name} </li>`).join("")}
    </ul>
    `;
  res.send(html);
});
app.get("/api/users", (req, res) => {
  console.log(req.headers)
  res.setHeader("X-myName","Nikhil Sharma")
  return res.json(ab);
});


app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = ab.find((user) => user.id === id);
    return res.json(user);
  })
  .patch((req, res) => {
     const id = Number(req.params.id);
     const user=ab.find((user) => user.id === id);
        
     if(user.id===id){
        user.first_name=req.params.first_name;
     }
    return res.json({ status: "pending" });
  })
  .delete((req, res) => {
    return res.json({ status: "pending" });
  });

// app.get('/api/users/:eid',(req,res)=>{
//     const eid= Number(req.params.eid)
//     const user=ab.find((user)=>user.employee_id===eid);
//     res.send(user);
// })
// http://localhost:8000/api/users/%2207-6908735%22



// app.post("/api/users", (req, res) => {
//   const body = req.body;
//   ab.push({...body,id:ab.length+1});
//   console.log(body);
//   fs.writeFile('./MOCK_DATA.json',JSON.stringify(ab),(err,data)=>{
//        return res.status(201).json({status:"success",id :ab.length})
//   })
// });
app.post("/api/users",async (req,res)=>{
  const body=req.body;
  if(!body||!body.first_name||!body.last_name||!body.email||!body.gender){
    res.status(400).json({msg:"All fields are required"})
  }
  const result = await Users.create({
    first_name:body.first_name,
    last_name:body.last_name,
    email:body.email,
    gender:body.gender
  })
  console.log(result)
  res.status(201).json({msg:"data inserted"})
})