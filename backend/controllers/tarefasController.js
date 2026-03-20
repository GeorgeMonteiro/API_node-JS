const db = require("../database/db");

// CREATE
exports.criar = (req, res) => {
  const { titulo } = req.body;

  db.run("INSERT INTO tarefas (titulo) VALUES (?)", [titulo], function (err) {
    if (err) return res.send(err);
    res.send({ id: this.lastID, titulo });
  });
};

// READ
exports.listar = (req, res) => {
  db.all("SELECT * FROM tarefas", [], (err, rows) => {
    if (err) return res.send(err);
    res.send(rows);
  });
};

// UPDATE
exports.atualizar = (req, res) => {
  const { id } = req.params;
  const { titulo } = req.body;

  db.run(
    "UPDATE tarefas SET titulo = ? WHERE id = ?",
    [titulo, id],
    function (err) {
      if (err) return res.send(err);
      res.send({ mensagem: "Atualizado" });
    }
  );
};

// DELETE
exports.deletar = (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM tarefas WHERE id = ?", [id], function (err) {
    if (err) return res.send(err);
    res.send({ mensagem: "Deletado" });
  });
};