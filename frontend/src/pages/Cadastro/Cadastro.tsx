import "../../assets/css/config.css"
import "../../assets/css/cadastro.css"


import Button from "../../assets/components/Button/Button"
import Input from "../../assets/components/Input/Input"
import A from "../../assets/components/Link/Link"

async function login(){
    const teste:string = document.querySelector("#input_email").value 
    alert(teste)
}

export default function cadastro(){
    return (<>
    <body className="fundo_cadastro">
        <div className="container">
            <h1>cadastro</h1>
            <Input type="text" texto="digite seu nome" id="input_username"/> 
            <Input type="text" texto="digite seu email" id="input_email"/> 
            <Input type="password" texto="digite sua senha" id="input_password1"/>          
            <Input type="password" texto="digite sua novamente senha" id="input_password2"/>          
            <Button id={"btn_login"} texto="logar" onClick={login}/>
            <A rota="/login" texto="login"/>
        </div>
    </body>
    </>)
}