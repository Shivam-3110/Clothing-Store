import Router from 'express';
import { authenticate,authenticateSeller } from '../middlewares/auth.middleware.js';
import { createProduct, getProducts, unlistProduct, listProduct } from '../controllers/product.controller.js';
import multer from 'multer';
import { createProductValidator, unlistProductValidator } from '../validators/product.validators.js';
const router = Router();

const upload = multer({ storage: multer.memoryStorage(),
    limits:{
        fileSize: 1 * 1024 * 1024 // 1 MB limit
    }
 });


router.post("/",authenticate,authenticateSeller,upload.array("images"),(req,res,next) => {
    try {
        req.body.price = JSON.parse(req.body.price)
        req.body.sizes = JSON.parse(req.body.sizes)
        next()
    } catch {
        res.status(400).json({ message: "Invalid JSON in price or sizes" })
    }
},createProductValidator,createProduct)


router.get("/",authenticate,getProducts)

router.patch("/unlist/:id",authenticate,authenticateSeller,unlistProductValidator,unlistProduct)

router.patch("/list/:id",authenticate,authenticateSeller,unlistProductValidator,listProduct)

export default router;

