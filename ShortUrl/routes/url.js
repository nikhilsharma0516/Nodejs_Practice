const express = require("express")
const{generateShortId}=require("../controller/url")
const router= express.Router();

router.post("/",generateShortId)

module.exports=router