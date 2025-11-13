document.getElementById('formProduto').addEventListener('submit', async e => {
    e.preventDefault();
    const produto = {
      nome: nome.value,
      categoria: categoria.value,
      preco: preco.value,
      quantidade: quantidade.value,
      data_cadastro: data_cadastro.value
    };
    const res = await fetch('http://localhost:3000/produtos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(produto)
    });
    const data = await res.json();
    message.textContent = res.ok ? data.message : data.error;
    formProduto.reset();
  });
  