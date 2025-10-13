const express=require('express');
const app=express();
const dotenv=require('dotenv');
const connectDB = require('./model/dbConfig');
const route=require("./routes/route")
const cors =require("cors");
const createAdmin = require('./script/admin');
dotenv.config();
app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
})
connectDB();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors())
createAdmin();
app.use("/user",route);
