import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import "dotenv/config"

type UserToken = {
    userId: number
    adm: boolean // use number se no banco for 0/1
}

// adiciona a propriedade user ao Request do Express
declare global {
    namespace Express {
        interface Request {
            user?: UserToken
        }
    }
}

const jwt_secret = "carlosAlberto" // depois mova para o .env

function auth(req: Request, res: Response, next: NextFunction) {
    const token = req.cookies?.token // cookies, no plural

    if (!token) {
        return res.status(401).json({ error: "Não autenticado" })
    }

    try {
        req.user = jwt.verify(token, jwt_secret) as UserToken
        next()
    } catch {
        res.status(401).json({ error: "Token inválido ou expirado" })
    }
}

export default auth