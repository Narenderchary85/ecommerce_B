import express from "express";
import ProductModel from "../../models/productModel/ProductModel.js";
import { verifyAdmin } from "../../middleware/validation.js";

const router=express.Router();

router.get('/getproduct',verifyAdmin,async(req,res)=>{
    try{
        const products=await ProductModel.find();
        res.status(200).json(products);
    }catch(err){
        res.status(500).json({ message: "Product Failed to Get", error: err.message, status: false });
    }
});

router.get('/getProductById/:id', async (req, res) => {
    try {
        const productId = req.params.id;
        
        const product = await ProductModel.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        
        res.status(200).json(product);
    } catch (err) {
        res.status(500).json({ message: "Get Product Failed", error: err.message, status: false });
    }
});

export default router;
