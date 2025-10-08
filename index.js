// Importa a nossa aplicação
const app = require("./src/app");

// Define a porta
const PORT = 300;

// Coloca a o servidor a escutar os pedidos HTTP
app.listen(PORT, () => {
  console.log(`Servidor a correr em ${PORT}`);
});
