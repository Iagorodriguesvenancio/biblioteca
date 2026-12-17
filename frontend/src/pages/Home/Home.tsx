import { Link } from "react-router-dom"
import unlogin from "../../assets/img/profil default instagram.jpg"

export default function Home(){
    return (<>
       <Link to={"/login"}><img src={unlogin} /></Link>
    </>)
}