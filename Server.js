const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.listen(2568,()=>{
    console.log("Listening to port 2568");
})

app.use(cors());

const connectToMDB = async () => {
    try{
        mongoose.connect("mongodb+srv://sai:honey@cluster0.r8k6sfp.mongodb.net/BRNDB?retryWrites=true&w=majority&appName=Cluster0");
        console.log("Successfully connected to MDB");
    }catch(err){
        console.log("Not connected to MDB",err);
    }
}

connectToMDB();