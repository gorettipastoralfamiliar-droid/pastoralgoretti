const express = require("express");
const cors = require("cors");
require("dotenv").config();

const membrosRoutes = require("./src/routes/membros");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/membros", membrosRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
