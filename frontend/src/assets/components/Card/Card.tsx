import "../../css/config.css"
import "./Card.css"

import A from "../Link/Link"

type CardProps = {
    Class?:string,
    id?:string,
    titulo:string,
    editora:string,
    autor:string,
    img:string
}

export default function Card({Class,id,titulo,editora,autor,img}:CardProps){
    return (<>
        <div className={Class} id={id}>
            <img src={img} alt={`Capa de ${titulo}`} />
            <h3>{titulo}</h3>
            <p>{autor}</p>
            <span>{editora}</span>
            
        </div>
    </>)
}