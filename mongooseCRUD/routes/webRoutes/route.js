const express=require('express');
const router=express.Router();
const { userInsert,userList,userDelete,userUpdate } = require('../../controller/web/enquiry');

router.post("/create",userInsert)

router.get("/view",userList)

router.route("/user/:id")
.delete(userDelete)
.put(userUpdate)

module.exports=router;