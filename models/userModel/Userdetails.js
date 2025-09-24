import mongoose from "mongoose";

const userdetail= new mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    age:{
        type:Number,    
        required:true
    },
    gender:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    phonenumber:{
        type:Number,
    },
});

const UserDetails=mongoose.model("userdetailschema",userdetail);
export default UserDetails;