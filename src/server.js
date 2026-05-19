const express = require('express');
require('dotenv').config()

const pool = require('./db')

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8000
const HOST = process.env.DB_HOST || "127.0.0.1";

app.get('/', (req, res) => {
  res.send('Servidor funcionando!');
});

app.get('/api/health', (req, res) => {
  res.status(200).send({ ok: true, message: "teste de saude" })
})

app.get("/api/test-db", async (req, res) => {


  try {

    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    res.status(200).json({ ok: true, message: "Conexão com o banco bem-sucedida!" });


  } catch (err) {
    res.status(500).json({ ok: false, message: `Erro ao conectar no banco ${err}: ${err.message}` })
  }

}
);


app.get('/api/jogos', async (req, res) => {
  try {

    const connection = await pool.getConnection();

    const [dadosJogos] = await connection.query("SELECT * FROM jogos")

    connection.release();

    await connection.ping();



    connection.release();
    res.status(200).json({ dadosJogos });

  } catch (err) {
    console.error("Erro ao buscar:", err);
    res.status(500).json({ erro: "erro aobuscar usuarios" })
  }

})

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://${HOST}:${PORT}`);
  console.log(`Teste de servidor rodando em http://${HOST}:${PORT}/api/test-db`);
  console.log(`Teste de saude rodando em http://${HOST}:${PORT}/api/health}`);
  console.log(`API rodando em http://${HOST}:${PORT}/api/jogos}`);
});