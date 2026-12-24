import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import unlogin from "../../assets/img/profil default instagram.jpg"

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

export default function Home() {
    const [livros, setLivros] = useState<Livro[]>([])
    useEffect(() => {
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

        getLivros()
    }, [])

    return (
        <div className="resre">
            {livros.map(livro => (
                <Card
                    key={livro.isbn}
                    id={livro.isbn}
                    titulo={livro.titulo}
                    autor={livro.autor}
                    editora={livro.editora}
                    img={livro.capa ?? unlogin}
                />
            ))}
        </div>
    )
}