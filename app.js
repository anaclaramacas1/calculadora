const express = require('express');
const fs = require('fs').promises;
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 🔹 BUSCAR HISTÓRICO
app.get('/imc', async (req, res) => {
  try {
    const dados = await fs.readFile('dados.json', 'utf-8');
    res.json(JSON.parse(dados));
  } catch (erro) {
    console.error(erro);
    res.json([]);
  }
});

// 🔹 SALVAR
app.post('/imc', async (req, res) => {
  try {
    const novo = req.body;

    let lista = [];

    try {
      const dados = await fs.readFile('dados.json', 'utf-8');
      lista = JSON.parse(dados);
    } catch {
      lista = [];
    }

    lista.push(novo);

    await fs.writeFile('dados.json', JSON.stringify(lista, null, 2));

    console.log('SALVOU:', novo);

    res.json({ mensagem: 'Salvo com sucesso!' });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao salvar' });
  }
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});