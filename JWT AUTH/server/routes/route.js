const express=require('express');
const route=express.Router();
const {signupController,getUser}=require("../controller/user");

route.get("/main",getUser)
route.post("/signup",signupController)
module.exports=route;