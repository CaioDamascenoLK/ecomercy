async function carregarProdutos() {
    const res = await fetch('http://localhost:3000/produtos');
    const produtos = await res.json();
  
    let html = '<table><tr><th>ID</th><th>Nome</th><th>Categoria</th><th>Preço</th><th>Qtd</th><th>Data</th><th>Ação</th></tr>';
    produtos.forEach(p => {
      html += `<tr id="p-${p.id}">
        <td>${p.id}</td>
        <td>${p.nome}</td>
        <td>${p.categoria}</td>
        <td>${p.preco}</td>
        <td>${p.quantidade}</td>
        <td>${p.data_cadastro}</td>
        <td><button onclick="deletar(${p.id})">🗑️</button></td>
      </tr>`;
    });
  
    html += '</table>';
    document.getElementById('tabelaProdutos').innerHTML = html;
  }
  
  async function deletar(id) {
    if (!confirm(`Excluir produto ID ${id}?`)) return;
    await fetch(`http://localhost:3000/produto/${id}`, { method: 'DELETE' });
    document.getElementById(`p-${id}`).remove();
  }
  
  window.onload = carregarProdutos;
  