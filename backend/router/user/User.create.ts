import express,{Request,Response} from "express";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();

import User from "../../server/User.db";

const router = express.Router();
router.use(express.json());
router.use(cookieParser());

router.post("/", async (req:Request,res:Response)=>{
    const {username,email,password} = req.body;

    if(!username || !email || !password){
        return res.status(422).json({men:"todos os campos são obrigatorios"})
    }

    const hashedPassword:string = await bcrypt.hash(password,10);
    
    User.createUser((error,userId)=>{
        if(error) return res.status(500).json({men:"erro ao criar o usuario",error})
        
        const token = jwt.sign({userId:userId,adm:0}, "carlosAlberto" ,{expiresIn:"24h"})

        res.cookie("token",token,{
             httpOnly: true,
            secure: false, // HTTPS
            sameSite: "strict",
            maxAge: 60 * 60 * 1000,
        })

        res.status(202).json({men:"usuario criado"})
    },{username,email,password:hashedPassword})
})

export default router