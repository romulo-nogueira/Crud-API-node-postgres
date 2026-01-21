const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "cadastro_alunos",
  password: "479561",
  port: 5432,
});

module.exports = pool;