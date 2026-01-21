const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Criar aluno
app.post("/alunos", async (req, res) => {
    try {
        const { nome, email, idade } = req.body;

        const result = await pool.query(
            "INSERT INTO alunos (nome, email, idade) VALUES ($1, $2, $3) RETURNING *",
            [nome, email, idade]
        );

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao criar aluno" });
    }
});

// Listar alunos
app.get("/alunos", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM alunos ORDER BY id"
        );
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao listar alunos" });
    }
});

// Atualizar aluno
app.put("/alunos/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, email, idade } = req.body;

        await pool.query(
            "UPDATE alunos SET nome=$1, email=$2, idade=$3 WHERE id=$4",
            [nome, email, idade, id]
        );

        res.sendStatus(200);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao atualizar aluno" });
    }
});

// Excluir aluno
app.delete("/alunos/:id", async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query(
            "DELETE FROM alunos WHERE id=$1",
            [id]
        );

        res.sendStatus(200);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao excluir aluno" });
    }
});

// Inicializa o servidor
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});
