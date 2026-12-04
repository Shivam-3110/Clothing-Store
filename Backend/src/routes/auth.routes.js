import express from 'express'
import {registerValidator,loginValidator} from '../validators/auth.validator.js'
import {register,login,refreshToken,getMe} from '../controllers/auth.controllers.js'
import {authenticate} from '../middlewares/auth.middleware.js'

const router = express.Router();

router.post('/register', registerValidator, register)
router.post('/login', loginValidator, login)
router.post('/refresh-token', refreshToken)
router.get('/me', authenticate, getMe)
export default router