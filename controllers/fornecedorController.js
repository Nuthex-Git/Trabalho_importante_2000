// Importa o model
const model = require("../models/fornecedorModel");

/* =====================================================
   LISTAR
===================================================== */
exports.index = (req, res) => {
    const fornecedor = model.listar();

    res.render("fornecedor/index", {
        fornecedor,
        fornecedorEditar: null
    });
};

/* =====================================================
   SALVAR
===================================================== */
exports.salvar = (req, res) => {

    model.salvar({
        nome: req.body.nome.toUpperCase(),
        cnpj: req.body.cnpj   
    });

    res.redirect("/fornecedor");
};

/* =====================================================
   FORM EDITAR
===================================================== */
exports.formEditar = (req, res) => {

    const fornecedor = model.listar();
    const fornecedorEditar = model.buscarPorId(req.params.id);

    res.render("fornecedor/index", {
        fornecedor,
        fornecedorEditar
    });
};

/* =====================================================
   EDITAR
===================================================== */
exports.editar = (req, res) => {

    model.editar(req.params.id, {
        nome: req.body.nome.toUpperCase(),
        cnpj: req.body.cnpj   // ✅ CORRIGIDO
    });

    res.redirect("/fornecedor");
};

/* =====================================================
   EXCLUIR
===================================================== */
exports.excluir = (req, res) => {
    model.excluir(req.params.id);
    res.redirect("/fornecedor");
};