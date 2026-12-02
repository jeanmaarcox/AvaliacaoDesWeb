const express = require("express");
const cors = require("cors");
const repositorio = require("./repository/movimentacaoRepository");

const app = express();
app.use(cors());
app.use(express.json());


app.get("/api/movimentacao/", (req, res) => {
  res.json(repositorio.listar());
});


app.get("/api/movimentacao/:id", (req, res) => {
  res.json(repositorio.buscar(req.params.id));
});


app.post("/api/movimentacao/", (req, res) => {
  res.json(repositorio.cadastrar(req.body));
});


app.put("/api/movimentacao/:id", (req, res) => {
  res.json(repositorio.alterar(req.params.id, req.body));
});


app.delete("/api/movimentacao/:id", (req, res) => {
  repositorio.excluir(req.params.id);
  res.json({ mensagem: "Excluído" });
});

app.get("/api/estoque", (req, res) => {
  res.json(repositorio.listarEstoque());
});

app.listen(3000, () => console.log("API rodando em http://localhost:3000"));