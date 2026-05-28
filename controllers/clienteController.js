// Importa o model
const model = require("../models/clienteModel");

/* =====================================================
   LISTAR
===================================================== */
exports.index = (req, res) => {
    const cliente = model.listar();

    res.render("cliente/index", {
        cliente,
        clienteEditar: null
    });
};

/* =====================================================
   SALVAR
===================================================== */
exports.salvar = (req, res) => {

    model.salvar({
        nome: req.body.nome.toUpperCase(),
        cpf: req.body.cpf
    });

    res.redirect("/cliente");
};

/* =====================================================
   FORM EDITAR
===================================================== */
exports.formEditar = (req, res) => {

    const cliente = model.listar();
    const clienteEditar = model.buscarPorId(req.params.id);

    res.render("cliente/index", {
        cliente,
        clienteEditar
    });
};

/* =====================================================
   EDITAR
===================================================== */
exports.editar = (req, res) => {

    model.editar(req.params.id, {
        nome: req.body.nome.toUpperCase(),
        cpf: req.body.cpf
    });

    res.redirect("/cliente");
};

/* =====================================================
   EXCLUIR
===================================================== */
exports.excluir = (req, res) => {
    model.excluir(req.params.id);
    res.redirect("/cliente");
};