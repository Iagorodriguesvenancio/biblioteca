import { useNavigate } from "react-router-dom"

import "../../assets/css/config.css"
import "../../assets/css/login.css"


import Button from "../../assets/components/Button/Button"
import Input from "../../assets/components/Input/Input"
import A from "../../assets/components/Link/Link"

export default function Login() {
    const navigate = useNavigate()

    async function login() {
        const dados = await fetch("http://localhost:3000/login",{
            method:"POST",
            credentials:"include",
            headers:{ "Content-Type": "application/json"},
            body: JSON.stringify({
                email:document.getElementById("input_login_email").value,
                password:document.getElementById("input_login_password").value
            })
        })

        const resposta = await dados.json()

        alert(resposta.men)

        if (dados) {
            navigate("/")
        }
    }

    return (<>
        <body className="fundo_login">
            <div className="container_login">
                <h1>login</h1>
                <Input type="text" texto="digite seu email" id="input_login_email" />
                <Input type="password" texto="digite sua senha" id="input_login_password" />

                <Button id={"btn_login"} texto="logar" onClick={login} />
                <A rota="/cadastro" texto="cadastro" />
            </div>
        </body>

    </>)
}