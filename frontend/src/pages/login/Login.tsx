import "../../assets/css/config.css"
import "../../assets/css/login.css"


import Button from "../../assets/components/Button/Button"
import Input from "../../assets/components/Input/Input"
import A from "../../assets/components/Link/Link"

async function login(){
    const teste:string = document.querySelector("#input_email").value 
    alert(teste)
}

export default function Login(){
    return (<>
    <body className="fundo_login">
        <div className="container_login">
            <h1>login</h1>
            <Input type="text" texto="digite seu email" id="input_login_email"/> 
            <Input type="password" texto="digite sua senha" id="input_login_email"/> 
           
            <Button id={"btn_login"} texto="logar" onClick={login}/>
            <A rota="/cadastro" texto="cadastro"/>
        </div>
    </body>
        
    </>)
}