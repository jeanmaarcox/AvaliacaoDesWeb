const express = require("express");
const cors = require("cors");
const repositorio = require("./repository/movimentacaoRepository");

const app = express();
app.use(cors());
app.use(express.json());

// Listar todas
app.get("/api/movimentacao/", (req, res) => {
  res.json(repositorio.listar());
});

// Buscar uma pelo id
app.get("/api/movimentacao/:id", (req, res) => {
  res.json(repositorio.buscar(req.params.id));
});

// Cadastrar
app.post("/api/movimentacao/", (req, res) => {
  res.json(repositorio.cadastrar(req.body));
});

// Alterar
app.put("/api/movimentacao/:id", (req, res) => {
  res.json(repositorio.alterar(req.params.id, req.body));
});

// Excluir
app.delete("/api/movimentacao/:id", (req, res) => {
  repositorio.excluir(req.params.id);
  res.json({ mensagem: "Excluído" });
});

app.listen(3000, () => console.log("API rodando em http://localhost:3000"));