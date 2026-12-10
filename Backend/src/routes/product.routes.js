import Router from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import { createProduct,getProducts } from '../controllers/product.controller.js';
import multer from 'multer';
import { createProductValidator } from '../validators/product.validators.js';
const router = Router();

const upload = multer({ storage: multer.memoryStorage(),
    limits:{
        fileSize: 1 * 1024 * 1024 // 1 MB limit
    }
 });


router.post("/",authenticate,(req,res,next)=>{
    if(req.user.role !== "seller"){
        return res.status(403).json({
            message:"user is not authorize to create products"
        })
    }
    next() 
},upload.array("images"),(req,res,next) => {
   req.body.price = JSON.parse(req.body.price)
   req.body.sizes = JSON.parse(req.body.sizes)

   next()
} ,createProductValidator ,createProduct)  


router.get("/",authenticate,getProducts)


export default router;

