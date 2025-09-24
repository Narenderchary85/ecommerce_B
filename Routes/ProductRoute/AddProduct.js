import express from "express";
import upload from "../../cloud/upload.js";
import ProductModel from "../../models/productModel/ProductModel.js";
import { verifyAdmin } from "../../middleware/validation.js";

const router=express.Router();


router.post('/addproduct', upload.single("image"),verifyAdmin, async (req, res) => {
    try {
        const { name, description, price, rating } = req.body;

        const newProduct = new ProductModel({
            name: name,
            description: description,
            price: price,
            image: req.file.path,
            rating: rating, 
        });
        const savedProduct = await newProduct.save();

        res.status(201).json({ message: "Successfully uploaded product",status:true}); 

    } catch(err) {
        res.status(500).json({ message: "Add Product Failed", error: err.message, status: false });
    }
});


export default router;