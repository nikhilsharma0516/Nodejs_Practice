const express = require("express");
const app = express();
// const fs = require("fs");
const mongoose=require('mongoose')
// const ab = require("./MOCK_DATA.json"); 
const port = 8001;

app.use(express.urlencoded({ extended: false }));
app.listen(port, () => {
  console.log(`server is running at http://localhost:${port}`);
});
// database connection

mongoose.connect('mongodb://127.0.0.1:27017/app')
  .then(() => console.log("MongoDB connected successfully"))
  .catch(err => console.error("Connection error:", err));

// db schema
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
},{timestamps:"true"})

const Users=mongoose.model('users',userSchema)
app.post("/api/users",async (req,res)=>{
  const body=req.body;
  if(!body||!body.first_name||!body.last_name||!body.email||!body.gender){
    return res.status(400).json({msg:"All fields are required"})
  }
  const result = await Users.create({
    first_name:body.first_name,
    last_name:body.last_name,
    email:body.email,
    gender:body.gender
  })
  console.log(result)
  return res.status(201).json({msg:"data inserted"})
},)

app.get("/users",async(req,res)=>{
  const allUsers=await Users.find({});
  const html = `
    <ul>
        ${allUsers.map((user) => `<li>${user.first_name} - ${user.email}</li>`).join("")}
    </ul>
    `;
  res.send(html);
})

app.get("/api/users",async(req,res)=>{
  const allUsers=await Users.find({})
  return res.status(200).json(allUsers)
})

app.route("/api/users/:id")
.get(async (req,res)=>{
  const user=await Users.findById(req.params.id);
  if(!user) return res.status(404).json({ msg: "User not found" });
  return res.json(user)
})
.patch(async (req,res)=>{
    await Users.findByIdAndUpdate(req.params.id,{last_name:"kutta"})
    return res.json({msg:"success"})
})



// file se kara hua kaam


// app.use((req,res,next)=>{
//   req.username="Nikku1506"
//   fs.appendFile('log.txt',`\n ${Date()} ${req.method} ${req.path}`, (err,data)=>{
//     next()
//   })
//   console.log("first middleware");
//   next();
// })

// app.use((req,res,next)=>{
//   console.log("Second middleware and data from first middleware is",req.username);
//   next();
// })
// 
// app.get("/users", async(req, res) => {
//   const html = `
//     <ul>
//         ${ab.map((user) => `<li>${user.first_name} </li>`).join("")}
//     </ul>
//     `;
//   res.send(html);
// });
// app.get("/api/users", (req, res) => {
//   console.log(req.headers)
//   res.setHeader("X-myName","Nikhil Sharma")
//   return res.json(ab);
// });


// app
//   .route("/api/users/:id")
//   .get((req, res) => {
//     const id = Number(req.params.id);
//     const user = ab.find((user) => user.id === id);
//     return res.json(user);
//   })
//   .patch((req, res) => {
//      const id = Number(req.params.id);
//      const user=ab.find((user) => user.id === id);
        
//      if(user.id===id){
//         user.first_name=req.params.first_name;
//      }
//     return res.json({ status: "pending" });
//   })
//   .delete((req, res) => {
//     return res.json({ status: "pending" });
//   });



// app.post("/api/users", (req, res) => {
//   const body = req.body;
//   ab.push({...body,id:ab.length+1});
//   console.log(body);
//   fs.writeFile('./MOCK_DATA.json',JSON.stringify(ab),(err,data)=>{
//        return res.status(201).json({status:"success",id :ab.length})
//   })
// });
