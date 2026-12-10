import productModel from '../models/product.model.js';

export const createProduct = async(req,res)=>{
    try{
          



         res.status(201).json({
            message:"Product created successfully",
         })
    }
    catch(err){
        res.status(500).json({message: err.message}); 
}
}