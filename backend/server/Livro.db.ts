import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();

type Dados = {
  id_livro?: number;
  isbn?: string;
  titulo?: string;
  genero?: string;
  autor?: string;
  editora?: string;
  capas?: Buffer;
};

type getLivrosCallback = (
  error: mysql.QueryError | null,
  livros: (Dados & mysql.RowDataPacket)[] | null
) => void;


export default class Livro{
    static connect() {
        return mysql.createConnection({
            host: "localhost",
            port: 3306,
            user: "root",
            password: "",
            database: "biblioteca",
        });
    }

    static getLivros(callback:getLivrosCallback){
        const connection = Livro.connect()

        connection.query<mysql.RowDataPacket[]>(
            "SELECT livro.isbn,livro.titulo,livro.icon,genero.nome as genero,autor.nome AS autor,editora.nome AS editora FROM livro  JOIN genero on livro.genero = genero.id_genero JOIN autor on livro.autor = autor.id_autor JOIN editora on livro.editora = editora.id_editora",
            (error,resultado)=>{
                callback(error,resultado)
            }
        )
    }

}