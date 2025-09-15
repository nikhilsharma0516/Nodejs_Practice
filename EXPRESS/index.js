const http =require('http');
const express=require('express');
const app=express();
app.get('/',(req,res)=>{
    return res.send("It is home papge");
})
app.get('/about',(req,res)=>{
    if(req.query.name===false){
        return res.send("Name is required");
    }
    else{
        return res.send("It is about papge "+req.query.name);
    }
})

app.listen(8000,()=> console.log("Server is running on port 8000"));