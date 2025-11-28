const pool = require("../db");

exports.listar = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM membros_pastoral ORDER BY id");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

exports.buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM membros_pastoral WHERE id = $1", [id]);
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

exports.criar = async (req, res) => {
  try {
    const dados = req.body;
    const campos = Object.keys(dados).join(", ");
    const valores = Object.values(dados);
    const placeholders = valores.map((_, i) => `$${i + 1}`).join(", ");

    const query = `INSERT INTO membros_pastoral (${campos}) VALUES (${placeholders}) RETURNING *`;

    const result = await pool.query(query, valores);
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

exports.atualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const dados = req.body;

    const setValues = Object.keys(dados)
      .map((campo, i) => `${campo} = $${i + 1}`)
      .join(", ");

    const valores = Object.values(dados);

    const query = `UPDATE membros_pastoral SET ${setValues} WHERE id = $${valores.length + 1} RETURNING *`;

    const result = await pool.query(query, [...valores, id]);
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

exports.deletar = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM membros_pastoral WHERE id = $1", [id]);
    res.json({ mensagem: "Membro removido." });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};
