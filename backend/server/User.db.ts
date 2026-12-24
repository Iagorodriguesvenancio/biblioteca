import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();

type Dados = {
  id_usuario?: number;
  username?: string;
  email?: string;
  password?: string;
  icon?: Buffer;
};

type CreateUserCallback = (
  error: mysql.QueryError | null,
  insertId: number | null
) => void;

type LoginCallback = (
  error: mysql.QueryError | null,
  usuarios: (Dados & mysql.RowDataPacket)[] | null
) => void;

export default class User {
  static connect() {
    return mysql.createConnection({
      host: "localhost",
      port: 3306,
      user: "root",
      password: "",
      database: "biblioteca",
    });
  }

  static createUser(callback: CreateUserCallback, dados: Dados) {
    const connection = User.connect();

    connection.query<mysql.ResultSetHeader>(
      "INSERT INTO `usuario` (username, email, password) VALUES (?, ?, ?)",
      [dados.username, dados.email, dados.password],
      (error, resposta) => {
        connection.end();

        if (error) {
          return callback(error, null);
        }
        callback(null, resposta.insertId);
      }
    );
  }

  static login(callback: LoginCallback,dados: Dados){
     const connection = User.connect();

     connection.query<mysql.RowDataPacket[]>(
      "SELECT * FROM `usuario` WHERE email = ?",
      [dados.email],
      (error,resultado) =>{
        connection.end()

        callback(error,resultado)
      }
     )
  }

  static getUser(callback:LoginCallback,dados:Dados){
    const connection = User.connect();

    connection.query<mysql.RowDataPacket[]>(
      "SELECT username,email,password,icon FROM `usuario`",
      [dados.id_usuario],
      (error,resultado) => {
        callback(error,resultado)
      }
    )
  }
}