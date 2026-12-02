const API = "http://localhost:3000/api/movimentacao/";

// funcao listar
async function listar() {
  const resposta = await fetch(API);
  const movimentacoes = await resposta.json();

  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  movimentacoes.forEach(m => {
    const tipo = m.tipo === "E"
      ? '<span class="entrada">Entrada</span>'
      : '<span class="saida">Saída</span>';

    lista.innerHTML += `
      <tr>
        <td>${m.id}</td>
        <td>${m.produto}</td>
        <td>${tipo}</td>
        <td>${m.quantidade}</td>
        <td>${m.responsavel}</td>
        <td>
          <button onclick="editar(${m.id})">Editar</button>
          <button class="excluir" onclick="excluir(${m.id})">Excluir</button>
        </td>
      </tr>`;
  });

  await listarEstoque();
}

// aqui vejo saldo atual do produto
async function listarEstoque() {
  const resposta = await fetch("http://localhost:3000/api/estoque");
  const produtos = await resposta.json();
  const tabelaEstoque = document.getElementById("estoque");

  tabelaEstoque.innerHTML = "";

  produtos.forEach(item => {
    const linha = document.createElement("tr");
    const celulaProduto = document.createElement("td");
    const celulaSaldo = document.createElement("td");

    celulaProduto.textContent = item.produto;
    celulaSaldo.textContent = item.saldo;

    linha.appendChild(celulaProduto);
    linha.appendChild(celulaSaldo);
    tabelaEstoque.appendChild(linha);
  });
}


document.getElementById("form").addEventListener("submit", async function (event) {
  event.preventDefault();

  const id = document.getElementById("id").value;

  const dados = {
    produto: document.getElementById("produto").value,
    tipo: document.getElementById("tipo").value,
    quantidade: Number(document.getElementById("quantidade").value),
    responsavel: document.getElementById("responsavel").value
  };

  if (id) {
    await fetch(API + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    });
  } else {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    });
  }

  this.reset();
  document.getElementById("id").value = "";
  listar();
});


async function editar(id) {
  const resposta = await fetch(API + id);
  const m = await resposta.json();

  document.getElementById("id").value = m.id;
  document.getElementById("produto").value = m.produto;
  document.getElementById("tipo").value = m.tipo;
  document.getElementById("quantidade").value = m.quantidade;
  document.getElementById("responsavel").value = m.responsavel;
}


async function excluir(id) {
  await fetch(API + id, { method: "DELETE" });
  listar();
}

listar();
