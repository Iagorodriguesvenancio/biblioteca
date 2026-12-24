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

function paraDataURL(capa?: Buffer | null): string | null {
  if (!capa || capa.length === 0) return null;

  // identifica o formato pelos primeiros bytes do arquivo
  let mime = "image/jpeg";
  if (capa[0] === 0x89 && capa[1] === 0x50) mime = "image/png";
  else if (capa[0] === 0x47 && capa[1] === 0x49) mime = "image/gif";
  else if (capa.toString("ascii", 8, 12) === "WEBP") mime = "image/webp";

  return `data:${mime};base64,${capa.toString("base64")}`;
}

router.get("/", (req: Request, res: Response) => {
  Livro.getLivros((error, resultado) => {
    if (error) {
      console.error(error);
      return res.status(500).json({ men: "erro ao pegar os livros" });
    }

    const livros = (resultado ?? []).map(({ icon, ...livro }) => ({
      ...livro,
      capa: paraDataURL(icon),
    }));

    res.status(200).json(livros);
  });
});

export default router