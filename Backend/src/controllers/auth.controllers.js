import userModel from '../models/user.model.js'
import bcrypt from 'bcryptjs'
import { createAccessToken } from '../utils/auth.utils.js'

export const register = async (req, res) => {
    try{
        const {name, email, passwordHash} = req.body
        const isUserExist = await userModel.findOne({email})
        if(isUserExist){
            return res.status(400).json({message: "User already exists"})
        }
        const user = await userModel.create({name,
             email, 
             passwordHash:await bcrypt.hash(passwordHash, 12)})
             
             const accessToken = createAccessToken({
                userId: user._id,
                role:user.role
             })
             const refreshToken = createAccessToken({
                userId: user._id,
                role:user.role
             })
        res.status(201).json({message: "User created successfully", user})
    }catch(error){
        res.status(500).json({message: error.message})
    }
}


