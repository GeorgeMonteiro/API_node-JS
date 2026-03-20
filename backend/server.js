const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const tarefasRoutes = require("./routes/tarefasController");

app.use("/tarefas", tarefasRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});