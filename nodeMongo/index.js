const express=require('express');
const mongoose=require('mongoose');
const { dbConnect } = require('./db');
const { ObjectId } = require("mongodb");

const app=express();
app.use(express.json());

app.route("/students")
.get(async(req,res)=>{
    let myDb=await dbConnect();
    let studentCollection=myDb.collection("students");
    let students=await studentCollection.find({}).toArray();
    let resObj={
        status:200,
        data:students
    }
    return res.send(resObj);
})
.post(async (req,res)=>{
    let myDb=await dbConnect();
    let studentCollection=myDb.collection("students");
    let obj={
        sname:req.body.sname,
        semail:req.body.semail,
        age:req.body.age
    }
    if(obj.sname==undefined || obj.semail==undefined || obj.age==undefined){
       return res.send("Please provide all the details");
    }
    await studentCollection.insertOne(obj);
    let resObj={
        status:200,
        message:"Student added successfully"
    }
   return res.send(resObj);
});

app.route("/students/:id")
.put(async (req,res)=>{
    let params=String(req.params.id);
    let myDb=await dbConnect();
    let studentCollection=myDb.collection("students");
    let obj={
        
    }
    if(req.body.sname!=undefined && req.body.sname!=""&& req.body.sname!=null){
        obj['sname']=req.body.sname
    }
    if(req.body.semail!=undefined && req.body.semail!=""&& req.body.semail!=null){
        
        obj['semail']=req.body.semail
    }

    let update=studentCollection.updateOne({_id:new ObjectId(params)},{$set:obj});
    let resObj={
        status:200,
        message:"Student updated successfully",
        data:update

    }
    console.log("User updated with id: "+params);
    return res.send(resObj)
})
.delete(async (req,res)=>{
    let params=String(req.params.id);
    console.log(params);
    let myDb=await dbConnect();
    let studentCollection=myDb.collection("students");
    let result=await studentCollection.deleteOne({_id:new ObjectId(params)});
    let resObj={
        status:200,
        message:"Student deleted successfully",
        data:result

    }
    console.log("User deleted with id: "+params);
    return res.send(resObj)
});

app.listen(8000,()=>{
    console.log("Server is running at port 8000");
});