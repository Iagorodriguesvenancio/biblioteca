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

export default class User {
  static connect() {
    return mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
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
}