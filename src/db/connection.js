import mongoose from "mongoose";

async function connectDB(){
 await mongoose.connect(process.env.DB_URL).then(()=>{
    console.log("db connection successfully");  
 }).catch((error)=>{
    console.log("fail to connect db" , error.message); 
 })
 }
export default connectDB