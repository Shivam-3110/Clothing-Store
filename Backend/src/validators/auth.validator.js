import {body, validationResult} from 'express-validator'

  export const registerValidator = [
    body('email')
    .trim()
    .exists().withMessage("Email is required").bail()
    .isEmail().withMessage("Email is not valid"),
    body('name')
    .trim()
    .isString().withMessage("Name must be a string").bail()
    .exists().withMessage("Name is required")
    .isLength({min:3,max:50}).withMessage("Name must be at least 3 characters long"),
   body("password")
   .exists().withMessage("passoword is mandatory").bail()
   .isString().withMessage("password must be string")
   .isLength({min:6,max:100}).withMessage("password must be at least 6 characters long"),
(req,res,next) => {
     const errors = validationResult(req)
     if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()})
     }
     next()
   }
]

export const loginValidator = [
   body('email')
   .trim()
   .exists().withMessage("Email is required").bail()
   .isEmail().withMessage("Email is not valid"),
   body('password')
   .exists().withMessage("Password is required").bail()
   .isString().withMessage("Password must be a string"),
   (req,res,next) => {
     const errors = validationResult(req)
     if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()})
     }
     next()
   }
]