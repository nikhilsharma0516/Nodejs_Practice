const express=require("express") 

const User=require("../models/user")

async function postUser (req,res){
    console.log("post method")
    const body=req.body
    if(!body||!body.firstName||!body.email){
    return res.status(400).json({msg:"All fields are required"})
  }
  const result = await User.create({
    firstName:body.firstName,
    email:body.email
  })
  console.log(result)
  return res.status(201).json({msg:"data inserted"})
}

async function getAllusers(req,res){
    const allUsers=User.find({})
    return res.json(allUsers)
}
async function getUserbyId(req,res){
    const person=await User.findById(req.params.id)
    if(!person) return res.send("User do not exist")
    return    res.json(person)
}

module.exports={postUser,getAllusers,getUserbyId}