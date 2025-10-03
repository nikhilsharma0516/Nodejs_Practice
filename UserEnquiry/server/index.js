let express=require('express');
let app=express();
let coros=require('cors');

let mongoose=require('mongoose');
const enquiryRouter = require('./App/routes/web/enquiryRoute');

require('dotenv').config();

app.use(express.json());
app.use(coros());

mongoose.connect(process.env.dbUrl).then(()=>{console.log("Connected to DB")}).catch((err)=>{console.log(err)});

app.listen(process.env.port, ()=>{
    console.log(`Server is running on port ${process.env.port}`);
});

app.use('/website/enquiry',enquiryRouter)