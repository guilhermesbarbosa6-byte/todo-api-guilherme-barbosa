const categoriaService = require("../services/categoriaService");

async function listar(req, res) {
  const categorias = await categoriaService.listarCategorias(req.query);
  res.status(200).json(categorias);
}

async function buscarPorId(req, res) {
  const categoria = await categoriaService.buscarCategoriaPorId(req.params.id);
  if (!categoria) {
    res.status(404).json({ erro: "Categoria nao encontrada" });
    return;
  }
  res.status(200).json(categoria);
}

async function criar(req, res) {
  const erro = categoriaService.validarCategoria(req.body, true);
  if (erro) {
    res.status(400).json({ erro });
    return;
  }

  const novaCategoria = await categoriaService.criarCategoria(req.body);
  res.status(201).json(novaCategoria);
}


async function deletar(req, res) {
  const apagou = await categoriaService.deletarCategoria(req.params.id);
  if (!apagou) {
    res.status(404).json({ erro: "categoria nao encontrada" });
    return;
  }
  res.status(204).send();
}

async function atualizarCategoria(id, dados) {
const [resultado] = await db.query("UPDATE categorias SET nome = ? WHERE id = ?", [
dados.nome,
id,
]);
if (resultado.affectedRows === 0) return null;
return await buscarCategoriaPorId(id);
}

const atualizar = async (req, res) => {
    // sua lógica de atualização aqui
};

module.exports = {listar,buscarPorId,criar,deletar,atualizarCategoria,atualizar};
