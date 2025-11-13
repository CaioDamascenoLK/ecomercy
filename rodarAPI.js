const express = require('express');
const cors = require('cors');
const acessaBancoNoServidor = require('./acessaBancoNoServidor');

const app = express();
app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
  res.send('🚀 API JukaStore rodando e conectada!');
});


app.post('/produtos', (req, res) => {
  const { nome, categoria, preco, quantidade, data_cadastro } = req.body;

  console.log('📦 Recebido do front:', req.body);

  const sql = `
    INSERT INTO jukastore_produtos (nome, categoria, preco, quantidade, data_cadastro)
    VALUES (?, ?, ?, ?, ?)
  `;

  acessaBancoNoServidor.query(sql, [nome, categoria, preco, quantidade, data_cadastro], (err, result) => {
    if (err) {
      console.error('❌ Erro ao inserir no banco:', err);
      return res.status(500).json({ error: 'Erro ao cadastrar produto no banco.' });
    }

    console.log('✅ Produto inserido com ID:', result.insertId);
    res.json({ message: 'Produto cadastrado com sucesso!', id: result.insertId });
  });
});


app.get('/produtos', (req, res) => {
  const sql = 'SELECT * FROM jukastore_produtos';
  acessaBancoNoServidor.query(sql, (err, results) => {
    if (err) {
      console.error('❌ Erro ao buscar produtos:', err);
      return res.status(500).json({ error: 'Erro ao buscar produtos.' });
    }
    res.json(results);
  });
});


app.get('/produto/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'SELECT * FROM jukastore_produtos WHERE id = ?';
  acessaBancoNoServidor.query(sql, [id], (err, results) => {
    if (err) {
      console.error('❌ Erro ao buscar produto:', err);
      return res.status(500).json({ error: 'Erro ao buscar produto.' });
    }
    if (results.length === 0) return res.status(404).json({ error: 'Produto não encontrado.' });
    res.json(results[0]);
  });
});


app.put('/produto/:id', (req, res) => {
  const { id } = req.params;
  const { nome, categoria, preco, quantidade, data_cadastro } = req.body;

  const sql = `
    UPDATE jukastore_produtos
    SET nome = ?, categoria = ?, preco = ?, quantidade = ?, data_cadastro = ?
    WHERE id = ?
  `;

  acessaBancoNoServidor.query(sql, [nome, categoria, preco, quantidade, data_cadastro, id], (err, result) => {
    if (err) {
      console.error('❌ Erro ao atualizar produto:', err);
      return res.status(500).json({ error: 'Erro ao atualizar produto.' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }

    console.log(`✅ Produto ${id} atualizado com sucesso.`);
    res.json({ message: 'Produto atualizado com sucesso!' });
  });
});


app.delete('/produto/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM jukastore_produtos WHERE id = ?';
  acessaBancoNoServidor.query(sql, [id], (err, result) => {
    if (err) {
      console.error('❌ Erro ao deletar produto:', err);
      return res.status(500).json({ error: 'Erro ao deletar produto.' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }

    console.log(`🗑️ Produto ${id} deletado com sucesso.`);
    res.json({ message: 'Produto deletado com sucesso!' });
  });
});


const PORT = 3000;
app.listen(PORT, () => console.log(`🛍️ Servidor rodando em http://localhost:${PORT}`));
