import mongoose from "mongoose";

const productSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    },
    image:{
        type:String
    },
    rating:{
        type:Number,
    },
});

const ProductModel=mongoose.model("ProductSchema",productSchema);
export default ProductModel;