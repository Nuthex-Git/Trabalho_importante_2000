// Importa o model
const model = require("../models/funcionarioModel");

/* =====================================================
   LISTAR
===================================================== */
exports.index = (req, res) => {

    const funcionario = model.listar();

    res.render("funcionario/index", {
        funcionario,
        funcionarioEditar: null
    });
};

/* =====================================================
   SALVAR
===================================================== */
exports.salvar = (req, res) => {

    model.salvar({
        nome: req.body.nome.toUpperCase(),
        email: req.body.email,
        cargo: req.body.cargo
    });

    res.redirect("/funcionario");
};

/* =====================================================
   FORM EDITAR
===================================================== */
exports.formEditar = (req, res) => {

    const funcionario = model.listar();
    const funcionarioEditar = model.buscarPorId(req.params.id);

    res.render("funcionario/index", {
        funcionario,
        funcionarioEditar
    });
};

/* =====================================================
   EDITAR
===================================================== */
exports.editar = (req, res) => {

    model.editar(req.params.id, {
        nome: req.body.nome.toUpperCase(),
        email: req.body.email,
        cargo: req.body.cargo
    });

    res.redirect("/funcionario");
};

/* =====================================================
   EXCLUIR
===================================================== */
exports.excluir = (req, res) => {
    model.excluir(req.params.id);
    res.redirect("/funcionario");
};