const express = require("express");
const path = require("path");

const homeRoutes = require("./routes/homeRoutes");
const lembretesRuotes = require("./routes/lembretesRuotes");

const app = express();

app.set("view engine", "ejs");
app.set("viws", path.join(__dirname, "views"));

// Pasta publica

// ROTAS
app.use("/", homeRoutes);
app.use("/lembretes", lembretesRuotes);

// Se o user usar uma rota desconhecida
app.use((req, res) => {
  res.status(404).render("404", { tituloPagina: "Página não encontrada!" });
});

modulo.exports = app;
