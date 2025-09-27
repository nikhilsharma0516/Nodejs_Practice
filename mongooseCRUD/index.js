let express=require('express');
let mongoose=require('mongoose');
// let userModel=require('./models/database');

const { userInsert,userList,userDelete,userUpdate } = require('./controller/web/enquiry');
const router = require('./routes/webRoutes/route');
let app=express();
require('dotenv').config();

mongoose.connect(process.env.dburl).then(()=>{console.log("Database Connected")})

app.listen(process.env.PORT,()=>{console.log(`Server startrd at port ${process.env.PORT}`)})


app.use(express.json());

app.use('/web/api',router)