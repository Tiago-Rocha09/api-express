import mysql from "mysql2";
import knex from "knex";

//Criando conexão utilizando Knex
const connection = knex({
  client: "mysql2",
  connection: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
  },
  pool: {
    min: 0,
    max: 100,
  },
});

export { connection };
