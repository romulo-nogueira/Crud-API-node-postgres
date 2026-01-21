const express = require("express");
const cors = require("cors");
const pool = require ("pg");
const app = express();
app.use(cors())
app.use (express.json())

// Cadastrar Alunos

app.post("/alunos", async(req, res) =>{
    const {nome, email, idade} = request.doby;

    const result = await pool.query(
        "INSERT INTO alunos (nome, email, idade) VALUES ($1, $2, $3) RETURNING *",
        [nome, email, idade]
    );
    res.json(result.rows[0]);
})


//listar Alunos

app.get('/alunos', async(req, res)=>{
    const result = await pool.query(
        "SELECT * FROM alunos ORDER BY id"
    );

    res.json(result.rows)
});


//Atualizar Alunos
app.put("/alunos/:id", async (req, res) => {
    const {id} = req.params;
    const {nome, email, idade } = req.params;

    await pool.query(
        "UPDADE alunos SET nome=$1, email=$2, idade=$3 WHERE id=$4",
        [nome, email, idade, id]
    );
    res.sendStatus(200)
});


//Ecluir alunos

app.delete("/alunos/:id", async (req, res) => {
    const {id} = req.params;
    await pool.query(
        "DELETE FROM alunos WHERE id=$1",
        [id]
    ),
    res.sendStatus(200)
});

//Inicializar o servidor

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
})