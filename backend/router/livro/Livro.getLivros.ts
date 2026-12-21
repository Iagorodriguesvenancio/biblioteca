import express,{Request,Response} from "express";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();

import Livro from "../../server/Livro.db";

const router = express.Router();
router.use(express.json());
router.use(cookieParser());

router.get("/",(req:Request,res:Response)=>{
    Livro.getLivros((error,resultado)=>{
        if(error) return res.status(500).json({men:"erro ao pegar os livros",error})

        res.status(200).json(resultado)
    })
})

export default router