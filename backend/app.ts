import express,{Request,Response} from "express";
import cors from "cors"

const app = express();

app.use(cors({
    origin: "*", // Permite qualquer origem
    methods: ["GET", "POST", "OPTIONS", "UPDATE"], // Métodos permitidos
    allowedHeaders: ["Content-Type"], // Cabeçalhos permitidos
}))

app.get("/",(req:Request,res:Response)=>{
    res.send("hell word")
})


app.listen(3000, ()=>{
    console.log("http://localhost:3000");
})