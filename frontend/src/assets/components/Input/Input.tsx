import "../../css/config.css"
import "./Input.css"

type InputProps ={
    Class?:string,
    id?:string,
    type:string,
    texto:string
}

export default function Input({Class,id,type,texto}:InputProps){
    return   <input className={Class} id={id} type={type} placeholder={texto} />
}