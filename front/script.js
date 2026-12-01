const API = "http://localhost:3000/api/movimentacao/";

// LISTAR (GET)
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
}

// SALVAR: cadastra (POST) ou altera (PUT)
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

// EDITAR: busca pelo id (GET) e preenche o formulário
async function editar(id) {
  const resposta = await fetch(API + id);
  const m = await resposta.json();

  document.getElementById("id").value = m.id;
  document.getElementById("produto").value = m.produto;
  document.getElementById("tipo").value = m.tipo;
  document.getElementById("quantidade").value = m.quantidade;
  document.getElementById("responsavel").value = m.responsavel;
}

// EXCLUIR (DELETE)
async function excluir(id) {
  await fetch(API + id, { method: "DELETE" });
  listar();
}

listar();
