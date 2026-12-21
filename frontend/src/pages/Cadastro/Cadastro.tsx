import { useNavigate } from "react-router-dom"

import "../../assets/css/config.css"
import "../../assets/css/cadastro.css"


import Button from "../../assets/components/Button/Button"
import Input from "../../assets/components/Input/Input"
import A from "../../assets/components/Link/Link"

export default function Cadastro() {

    const navigate = useNavigate()
    async function cadastrar() {

        if (document.getElementById("input_cadastro_password1").value != document.getElementById("input_cadastro_password2").value) {
            alert("senhas diferentes")
            return
        }
        const dados = await fetch("http://localhost:3000/create/user", {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                username: document.getElementById("input_cadastro_username").value,
                email: document.getElementById("input_cadastro_email").value,
                password: document.getElementById("input_cadastro_password1").value
            })
        })

        const resposta = await dados.json()
        alert(resposta.men)

        if (dados) {
            navigate("/")
        }

    }


    return (<>
        <main className="fundo_cadastro">
            <div className="container_fundo">
                <h1>cadastro</h1>
                <Input type="text" texto="digite seu nome" id="input_cadastro_username" />
                <Input type="text" texto="digite seu email" id="input_cadastro_email" />
                <Input type="password" texto="digite sua senha" id="input_cadastro_password1" />
                <Input type="password" texto="digite sua novamente senha" id="input_cadastro_password2" />
                <Button id={"btn_login"} texto="cadastrar" onClick={cadastrar} />
                <A rota="/login" texto="login" />
            </div>
        </main>
    </>)
}