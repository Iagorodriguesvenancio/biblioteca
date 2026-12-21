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

router.post("/",(req:Request,res:Response)=>{
    const {email,password} = req.body

    if(!email || !password){
        return res.status(422).json({men:"todo os campos são necessarios"})
    }

    User.login((error,resultado)=>{
        if(error) return res.status(500).json({men:"erro ao logar o usuario",error})

        if(resultado?.length == 0) return res.status(500).json({men:"senha ou email errados"})

        if(bcrypt.compareSync(password, String(resultado[0]?.password))){
            const token = jwt.sign({userId:resultado[0]?.id_usuario,adm:resultado[0].adm}, "carlosAlberto" ,{expiresIn:"24h"})

            res.cookie("token",token,{
                httpOnly: true,
                secure: false, // HTTPS
                sameSite: "strict",
                maxAge: 60 * 60 * 1000,
            })

            res.status(200).json({men:"usuario logado"})
        }else{
            return res.status(500).json({men:"senha ou email errados"})
        }

    },{email})
})

export default router