const express = require("express");
const path = require("path");

const app = express();

// VIEW ENGINE (EJS)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// MIDDLEWARE PARA FORMULÁRIOS
app.use(express.urlencoded({ extended: true }));

// ROTAS
const categoriaRoutes = require("./routes/categoriaRoutes");
app.use("/categorias", categoriaRoutes);

const fornecedorRoutes = require("./routes/fornecedorRoutes");
app.use("/fornecedor", fornecedorRoutes);

const clienteRoutes = require("./routes/clienteRoutes");
app.use("/cliente", clienteRoutes);

const funcionarioRoutes = require("./routes/funcionarioRoutes");

app.use("/funcionario", funcionarioRoutes);

// ROTA PRINCIPAL
app.get("/", (req, res) => {
  res.render("index", {
    titulo: "Página Inicial",
  });
});

// ERRO 404 (opcional, mas recomendado)
app.use((req, res) => {
  res.status(404).send("Página não encontrada");
});

// SERVER
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});