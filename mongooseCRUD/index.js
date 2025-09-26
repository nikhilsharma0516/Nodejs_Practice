let express=require('express');
let mongoose=require('mongoose');
let app=express();
require('dotenv').config();

mongoose.connect(process.env.dburl).then(()=>{console.log("Database Connected")})

app.listen(process.env.PORT,()=>{console.log(`Server startrd at port ${process.env.PORT}`)})