const express=require("express")
const router=express.Router();
const User=require("../models/user")
const {postUser,getAllusers,getUserbyId}=require("../controller/index")
router.get('/',getAllusers)

router.post('/',postUser)


router.get('/:id',getUserbyId)

module.exports=router