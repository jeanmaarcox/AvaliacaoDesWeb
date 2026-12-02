let movimentacoes = [];
let proximoId = 1;

function listar() {
  return movimentacoes;
}

function buscar(id) {
  return movimentacoes.find(m => m.id == id);
}

function cadastrar(dados) {
  const mov = {
    id: proximoId++,
    produto: dados.produto,
    tipo: dados.tipo,
    quantidade: dados.quantidade,
    responsavel: dados.responsavel
  };
  movimentacoes.push(mov);
  return mov;
}

function alterar(id, dados) {
  const mov = buscar(id);
  mov.produto = dados.produto;
  mov.tipo = dados.tipo;
  mov.quantidade = dados.quantidade;
  mov.responsavel = dados.responsavel;
  return mov;
}

function excluir(id) {
  movimentacoes = movimentacoes.filter(m => m.id != id);
}

function listarEstoque() {
  const estoque = new Map();

  for (const m of movimentacoes) {
    const produto = m.produto.trim();
    const chave = produto.toLocaleLowerCase("pt-BR");
    const item = estoque.get(chave) || { produto, saldo: 0 };

    item.saldo += m.tipo === "E"
      ? Number(m.quantidade)
      : -Number(m.quantidade);

    estoque.set(chave, item);
  }

  return [...estoque.values()];
}

module.exports = { listar, buscar, cadastrar, alterar, excluir, listarEstoque };