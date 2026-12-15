import productModel from '../models/product.model.js';
import { uploadFile } from '../services/storage.service.js';

export const createProduct = async (req, res) => {
    try {
        const filesUrls = [];
        for (let i = 0; i < req.files.length; i++) {
            const response = await uploadFile({
                buffer: req.files[i].buffer,
                fileName: req.files[i].originalname,
            });
            filesUrls.push(response.url);
        }
        const product = await productModel.create({
            title: req.body.title,
            description: req.body.description,
            price: {
                amount: req.body.price.amount,
                currency: req.body.price.currency
            },
            sizes: req.body.sizes,
            images: filesUrls,
            seller: req.user.userId
        });
        res.status(201).json({ message: "Product created successfully", data: { product } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getProducts = async (req, res) => {
    try {
        const products = await productModel.find({ unlisted: false });
        res.status(200).json({ message: "Products fetched successfully", data: { products } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const unlistProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productModel.findById(id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        if (product.seller.toString() !== req.user.userId)
            return res.status(403).json({ message: "Not authorized to unlist this product" });
        await productModel.findByIdAndUpdate(id, { unlisted: true });
        res.status(200).json({ message: "Product unlisted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const listProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productModel.findById(id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        if (product.seller.toString() !== req.user.userId)
            return res.status(403).json({ message: "Not authorized to list this product" });
        await productModel.findByIdAndUpdate(id, { unlisted: false });
        res.status(200).json({ message: "Product listed successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
