import express,{Request,Response} from "express";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();

import User from "../../server/User.db";

import auth from "../../auth/authLogin";

const router = express.Router();
router.use(express.json());
router.use(cookieParser());

router.get("/", auth, (req, res) => {
    User.getUser((error, resultado) => {
        if (error) return res.status(500).json({ men: "erro ao pegar do usuario" })

        const usuarios = (resultado as any[]).map(u => ({
            ...u,
            icon: u.icon
                ? `data:image/jpeg;base64,${u.icon.toString("base64")}`
                : null
        }))

        return res.status(200).json(usuarios)
    }, { id_usuario: req.user!.userId })
})

export default router