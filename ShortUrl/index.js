const express = require("express");
const PORT = 8001;
const urlRoutes = require("./routes/url");
const { connectDB } = require("./connection");

const URL = require('../models/url')

const app = express();

// Middleware
app.use(express.json());

// Database connection
connectDB("mongodb://127.0.0.1:27017/url")
  .then(() => console.log("Database connected"))
  .catch(err => console.error(err));

// Routes
app.use("/url", urlRoutes);

app.get("/url/:shortId",async (req,res)=>{
    const shortID=req.params.shortId
    const entry=await URL.findByIdAndUpdate()
})
// Server
app.listen(PORT, () => console.log(`Server started at port ${PORT}`));
