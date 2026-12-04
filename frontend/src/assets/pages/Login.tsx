import {useState} from "react"

import "../css/config.css"
import "../css/Login.css"

import Input from "../components/input/input"
import Button from "../components/button/button"

function logar(){

}

export default function Cadastro(){
    return (
    <>
        <div className="container">
            <Input type="text" placeholder="username"/>
            <Input type="text" placeholder="email"/>
            <Input type="text" placeholder="cpf"/>
            <Input type="text" placeholder="password"/>
            <Button onClick={logar} text="cadastrar" />
        </div>
    </>
)
}
