import {body,validationResult} from "express-validator"

export const addToCartValidator = [

     body("productId")
     .exists().withMessage("productId is required").bail()
     .isString().withMessage("productId must be a string").bail()
     .isMongoId().withMessage("productId must be a valid MongoDB ObjectId"),

     body("quantity")
     .exists().withMessage("quantity is required").bail()
     .isInt({min:1}).withMessage("quantity must be an integer greater than or equal to 1"),
     
     body("size")
     .exists().withMessage("size is required").bail()
     .isString().withMessage("size must be a string").bail()
     .isIn(["XS","S","M","L","xL","XXL"]).withMessage("size must be one of the following: XS, S, M, L, xL, XXL"),
    
     (req,res,next) => {
        const errors = validationResult(req) 
        if(!errors.isEmpty()){
            return res.status(400).json({
                errors:errors.array()
            })
        }
        next()
    }

]