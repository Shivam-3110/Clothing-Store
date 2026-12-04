import userModel from '../models/user.model.js'
import bcrypt from 'bcrypt'
import { createAccessToken, createRefreshToken , readRefreshToken} from '../utils/auth.utils.js'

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
             res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
              });
        await userModel.findByIdAndUpdate(user._id, 
            {refreshToken:refreshToken})

        res.status(201).json({message: "User created successfully",
            user:{
                email: user.email,
                name: user.name,
                role: user.role,
              
            },
            accessToken
        })
    }catch(error){
        res.status(500).json({message: error.message})
    }
}

export const login = async (req, res) => {
    try{
        const {email, password} = req.body
        const user = await userModel.findOne({email})
        if(!user){
            return res.status(400).json({message: "User not found"})
        }
        const isMatch = await bcrypt.compare(password, user.passwordHash)
        if(!isMatch){
            return res.status(400).json({message: "Invalid credentials"})
        }
        const accessToken = createAccessToken({
            userId:user._id,
            role:user.role
        })
        const refreshToken = createRefreshToken({
            userId:user._id,
            role:user.role
        })
        await userModel.findByIdAndUpdate(user._id, {refreshToken:refreshToken})
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
          });
        res.status(200).json({message: "User logged in successfully",
            user:{
                email: user.email,
                name: user.name,
                role: user.role,
            },
            accessToken
        })
    }
    catch(error){
        res.status(500).json({message: error.message})
    }
}


export const refreshToken = async (req, res) => {
    try{
        const refreshToken = req.cookies.refreshToken
        if(!refreshToken){
            return res.status(401).json({message: "No refresh token provided"})
        }
        const decoded = readRefreshToken(refreshToken)
        const{userId, role} = decoded
        const user = await userModel.findById(decoded.userId)
        if(!user || user.refreshToken !== refreshToken){
            return res.status(401).json({message: "Invalid refresh token"})
        }
        const newAccessToken = createAccessToken({userId, role})
        const newRefreshToken = createRefreshToken({userId, role})
        await userModel.findByIdAndUpdate(userId, {refreshToken:newRefreshToken})
        res.cookie('refreshToken', newRefreshToken, {
            httpOnly: true,
          });
        res.status(200).json({accessToken:newAccessToken})
    }
    catch(error){
        res.status(500).json({message: error.message})
    }
}

export const getMe = async(req,res) => {
     const {userId,role} = req.user
     const user = await userModel.findById(userId)
     res.status(200).json({
        message:"user data fetch successfully",
        data:{
           user:{
              email: user.email,
                name: user.name,
                role: user.role,
        }
    }
     })
}