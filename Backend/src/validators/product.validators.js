import { body, param, validationResult } from 'express-validator';

export const createProductValidator = [
    body('title')
    .exists().withMessage('Title is required').bail()
    .isAlpha('en-US', {ignore: ' -'}).withMessage('Title must contain only letters and spaces').bail()
    .isString().withMessage('Title must be a string').bail()
    .isLength({min: 3, max: 100}).withMessage('Title must be between 3 and 100 characters')
    .trim(),
    body('description')
    .exists().withMessage('Description is required').bail()
    .isString().withMessage('Description must be a string').bail()
    .isLength({min: 10, max: 1000}).withMessage('Description must be between 10 and 1000 characters')
    .trim(),
    body("price.amount")
    .exists().withMessage('Price amount is required').bail()
    .isFloat({gt: 0}).withMessage('Price amount must be a positive number')
    .toFloat(),
    body("price.currency")
    .exists().withMessage('Price currency is required').bail()
    .isIn(['USD', 'EUR', 'INR']).withMessage('Price currency must be one of USD, EUR, INR'),
    body('sizes')
    .exists().withMessage('Sizes are required').bail()
    .isArray({min: 1}).withMessage('Sizes must be an array with at least one element')
    .custom((sizes) => {
        const validSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
        for (const item of sizes) {
            if (!item.size || !validSizes.includes(item.size))
                throw new Error(`Invalid size: ${item.size}`);
            if (typeof item.Stock !== 'number' || item.Stock < 0)
                throw new Error(`Invalid stock for size ${item.size}`);
        }
        return true;
    }),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
]

export const unlistProductValidator = [
    param('id')
    .exists().withMessage('Product ID is required').bail()
    .isMongoId().withMessage('Invalid Product ID format'),
    (req, res, next) => {
        const errors = validationResult(req);   
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }  
        next(); 
    }
]