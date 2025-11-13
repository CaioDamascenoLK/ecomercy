let editandoId = null;

async function carregarProdutos() {
  const res = await fetch('http://localhost:3000/produtos');
  const produtos = await res.json();

  let html = '<table><tr><th>ID</th><th>Nome</th><th>Categoria</th><th>Preço</th><th>Qtd</th><th>Data</th><th>Ação</th></tr>';
  produtos.forEach(p => {
    const data = p.data_cadastro.split('T')[0];
    html += `<tr id="p-${p.id}">
      <td>${p.id}</td>
      <td id="n-${p.id}">${p.nome}</td>
      <td id="c-${p.id}">${p.categoria}</td>
      <td id="pr-${p.id}">${p.preco}</td>
      <td id="q-${p.id}">${p.quantidade}</td>
      <td id="d-${p.id}" data-val="${data}">${data}</td>
      <td><button onclick="editar(${p.id})">✏️</button></td>
    </tr>`;
  });

  document.getElementById('tabelaProdutos').innerHTML = html + '</table>';
}

function editar(id) {
  if (editandoId) return alert('Salve ou cancele a edição atual primeiro!');
  editandoId = id;

  ['n','c','pr','q','d'].forEach(field => {
    const el = document.getElementById(`${field}-${id}`);
    const val = el.getAttribute('data-val') || el.textContent;
    const type = field === 'pr' || field === 'q' ? 'number' : (field === 'd' ? 'date' : 'text');
    el.innerHTML = `<input id="i-${field}-${id}" value="${val}" type="${type}" step="0.01">`;
  });

  document.querySelector(`#p-${id} td:last-child`).innerHTML =
    `<button onclick="salvar(${id})">💾</button><button onclick="cancelar()">❌</button>`;
}

async function salvar(id) {
  const produto = {
    nome: document.getElementById(`i-n-${id}`).value,
    categoria: document.getElementById(`i-c-${id}`).value,
    preco: document.getElementById(`i-pr-${id}`).value,
    quantidade: document.getElementById(`i-q-${id}`).value,
    data_cadastro: document.getElementById(`i-d-${id}`).value
  };

  const res = await fetch(`http://localhost:3000/produto/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto)
  });

  if (res.ok) {
    editandoId = null;
    carregarProdutos();
  } else alert('Erro ao atualizar!');
}

function cancelar() {
  editandoId = null;
  carregarProdutos();
}

window.onload = carregarProdutos;
