import jwt from "jsonwebtoken";
import doent from "dotenv"

const jwt_secret = "carlosAlberto"

function auth(req, res, next) {
    const token = req.cookie.token
    if (!token) {
        return res.status(401).json({ error: "Não autenticado" });
    }
    try {
        req.user = jwt.verify(token, jwt_secret);
        console.log("Token verificado com sucesso:", req.user);
        next();
    } catch {
        res.status(401).json({ error: "Token inválido ou expirado" });
    }
}

export default auth