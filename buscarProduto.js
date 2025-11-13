async function listarTodos() {
    const res = await fetch('http://localhost:3000/produtos');
    const produtos = await res.json();
    let html = '<table><tr><th>ID</th><th>Nome</th><th>Categoria</th><th>Preço</th><th>Quantidade</th><th>Data</th></tr>';
    produtos.forEach(p => {
      html += `<tr>
        <td>${p.id}</td>
        <td>${p.nome}</td>
        <td>${p.categoria}</td>
        <td>R$ ${p.preco}</td>
        <td>${p.quantidade}</td>
        <td>${p.data_cadastro}</td>
      </tr>`;
    });
    html += '</table>';
    document.getElementById('resultado').innerHTML = html;
  }
  