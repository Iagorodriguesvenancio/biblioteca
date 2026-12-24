import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import unlogin from "../../assets/img/profil default instagram.jpg"
import unCapa from "../../assets/img/unCapa.jpg"

import Card from "../../assets/components/Card/Card"

import "../../assets/css/config.css"
import "../../assets/css/Home.css"

type Livro = {
    isbn: string,
    titulo: string,
    genero: string,
    autor: string,
    editora: string,
    capa?: string
}

type User = {
    id_user?: number,
    username?:string,
    email?:string,
    icon?:string,
    adm?:number 
}

export default function Home() {
    const [user,setUser] = useState<User[]>([])
    const [livros, setLivros] = useState<Livro[]>([])
    useEffect(() =>  {
        async function getLivros() {
            try {
                const dados = await fetch("http://localhost:3000/get/livros", {
                    credentials: "include"
                })
                const resposta = await dados.json()
                setLivros(resposta)
            } catch (erro) {
                console.error("Erro ao buscar livros:", erro)
            }
        }

        async function getUser() {
            try{
                const dados = await fetch("http://localhost:3000/get/user",{
                    credentials:"include"
                })

                const resposta = await dados.json()
                setUser(resposta)
            } catch (erro) {
                 console.error("Erro ao buscar usuario:", erro)
            }
        }

        getUser()
        getLivros()
    }, [])

    return (<>
        <div className="menu">
            <p>{user[0]?.username}</p>
            <img src={user[0]?.icon || unlogin} alt="" />
        </div>
        <div className="corpo">
           
            <div className="main">
                {livros.map(livro => (
                    <Card
                        key={livro.isbn}
                        id={livro.isbn}
                        titulo={livro.titulo}
                        autor={livro.autor}
                        editora={livro.editora}
                        img={livro.capa ?? unCapa}
                    />
                ))}
            </div>

        </div>
        </>
    )
}