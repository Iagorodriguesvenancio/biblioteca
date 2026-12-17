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
    
})