import productModel from '../models/product.model.js';
import { uploadFile } from '../services/storage.service.js';
export const createProduct = async(req,res)=>{
    try{
          const filesUrls = [];
          for(let i = 0; i < req.files.length; i++){
            const response = await uploadFile({
                buffer: req.files[i].buffer,
                fileName: req.files[i].originalname,
            });
            filesUrls.push(response.url);
          }
         const product = await productModel.create({
            name: req.body.name,
            description: req.body.description,
            price:{
                amount: req.body.amount,
                currency: req.body.currency
            },
            sizes: req.body.sizes,
        
            images: filesUrls,
            seller: req.user.userId
         })
         


         res.status(201).json({
            message:"Product created successfully",
            data:{ product}
         })
    }
    catch(err){
        res.status(500).json({message: err.message}); 
}
}

export const getProducts = async(req,res)=>{
    try{
        const products = await productModel.find()
        res.status(200).json({
            message:"Products fetched successfully",
            data:{ products}
         })
    }
    catch(err){
        res.status(500).json({message: err.message}); 
    }
}