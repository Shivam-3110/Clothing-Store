import {Router} from "express"
import {addToCartValidator} from "../validators/cart.validator.js"
import { authenticate } from "../middlewares/auth.middleware.js";
import { addToCart, getCart } from "../controllers/cart.controller.js";
const router = Router()

router.post("/", addToCartValidator,authenticate,addToCart)
router.get("/",authenticate,getCart)
export default router;