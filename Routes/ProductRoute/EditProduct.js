import express from "express";
import upload from "../../cloud/upload.js";
import ProductModel from "../../models/productModel/ProductModel.js";
import { verifyAdmin } from "../../middleware/validation.js";

const router=express.Router();


router.put('/editproduct/:id', upload.single("image"), async (req, res) => {
    try {
        const productId = req.params.id;
        const productToUpdate = await ProductModel.findById(productId);
        let parsedTag;

        if (!productToUpdate) {
            return res.status(404).json({ message: "Product not found." });
        }

        let parsedDetails = {};
        if (req.body.details) {
            try {
                parsedDetails = JSON.parse(req.body.details);
            } catch (error) {
                return res.status(400).json({ message: "The details field is not valid." });
            }
        }

        const { name, description, price, originalPrice, category, rating, tags, gallery, onSale, isOutOfStock, stock, salePercentage} = req.body;
        const { origin, ingredients, weight, shelfLife, benefits } = parsedDetails;

        if (tags) {
            try {
                parsedTag = JSON.parse(req.body.tags);
            } catch (error) {
                return res.status(400).json({ message: "The tags" });
            }
        }
        
        if (name !== undefined) productToUpdate.name = name;
        if (description !== undefined) productToUpdate.description = description;
        if (price !== undefined) productToUpdate.price = price;
        if (originalPrice !== undefined) productToUpdate.originalPrice = originalPrice;
        if (category !== undefined) productToUpdate.category = category;
        if (rating !== undefined) productToUpdate.rating = rating;
        if (onSale !== undefined) productToUpdate.onSale = onSale;
        if (isOutOfStock !== undefined) productToUpdate.isOutOfStock = isOutOfStock;
        if (stock !== undefined) productToUpdate.stock = stock;
        if (salePercentage !== undefined) productToUpdate.salePercentage = salePercentage;
        if (req.file) {
            productToUpdate.image =req.file ? `${req.file.path}` : null;
        }
        if (gallery !== undefined) {
            productToUpdate.gallery = JSON.parse(gallery);
        }
        if (tags !== undefined) {
            productToUpdate.tags = parsedTag;
        }

        if (req.body.details) {
            productToUpdate.details = {
                origin: origin,
                ingredients: ingredients,
                weight: weight,
                shelfLife: shelfLife,
                benefits: benefits
            };
        }

        const updatedProduct = await productToUpdate.save();
        res.status(200).json({ 
            message: "Successfully updated product", 
            product: updatedProduct,
            status: true 
        });

    } catch (err) {
        res.status(500).json({ message: "Update Product Failed", error: err.message, status: false });
    }
});