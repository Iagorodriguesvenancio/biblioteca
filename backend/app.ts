import express,{Request,Response} from "express";
import cors from "cors"

const app = express();

app.use(cors({
    origin: "http://localhost:5173", // Permite qualquer origem
    credentials:true,
    methods: ["GET", "POST", "DELETE", "PUT"], // Métodos permitidos
    allowedHeaders: ["Content-Type"], // Cabeçalhos permitidos
}));

import createUser from "./router/user/User.create"

app.get("/",(req:Request,res:Response)=>{
    res.send("hell word");
});

app.use("/create/user",createUser)

app.listen(3000, ()=>{
    console.log("http://localhost:3000");
});