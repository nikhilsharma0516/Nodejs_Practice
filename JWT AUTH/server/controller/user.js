const express = require('express');
const createUser=require('./signup');
const user=require('../model/userModel')
async function signupController(req,res){
    try{
        const userData=req.body;
        const user=await createUser(userData,res);
        return res.status(201).json({message:"user created",user:user});
    }
    catch(err){
        console.log(err)
        return res.status(400).json({message:err.message});
    }
}

async function getUser(req,res) {
   const result=await user.find({})
   return res.json({result:result})
}
module.exports={signupController,getUser}