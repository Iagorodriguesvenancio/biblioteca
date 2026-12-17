import "../../css/config.css"
import "./Button.css"

type ButtonProps = {
    Class?: string ,
    id?: string,
    texto: string;
    onClick?: () => void;
};

export default function Button({Class,id, texto, onClick }: ButtonProps){
    return (<>
        <button className={Class} id={id}  onClick={onClick}>{texto}</button>
    </>)
}