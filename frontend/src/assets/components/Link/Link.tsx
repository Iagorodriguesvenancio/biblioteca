import "../../css/config.css"
import "./Link.css"

import { Link } from "react-router-dom"

type LinkProps ={
    rota:string,
    texto:string,
    className?:string
}

export default function A({rota,texto,className}:LinkProps){
    return  <Link to={rota} className={`link ${className ?? ""}`} viewTransition>{texto}</Link>
}