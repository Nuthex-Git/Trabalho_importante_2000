const fs = require("fs");
const path = require("path");

const caminho = path.join(__dirname, "../data/fornecedor.json");

/* ================= LER ================= */
function lerDados() {
    const dados = fs.readFileSync(caminho, "utf-8");
    return JSON.parse(dados);
}

/* ================= LISTAR ================= */
function listar() {
    return lerDados();
}

/* ================= SALVAR ================= */
function salvar(novoFornecedor) {

    const fornecedores = lerDados();

    const novo = {
        id: fornecedores.length > 0
            ? fornecedores[fornecedores.length - 1].id + 1
            : 1,

        nome: novoFornecedor.nome,
        cnpj: novoFornecedor.cnpj   // ✅ CORRIGIDO
    };

    fornecedores.push(novo);

    fs.writeFileSync(caminho, JSON.stringify(fornecedores, null, 2), "utf-8");
}

/* ================= BUSCAR ================= */
function buscarPorId(id) {

    const fornecedores = lerDados();

    return fornecedores.find(f => f.id == id);
}

/* ================= EDITAR ================= */
function editar(id, novoFornecedor) {

    const fornecedores = lerDados();

    const index = fornecedores.findIndex(f => f.id == id);

    if (index === -1) return false;

    fornecedores[index].nome = novoFornecedor.nome;
    fornecedores[index].cnpj = novoFornecedor.cnpj; // ✅ CORRIGIDO

    fs.writeFileSync(caminho, JSON.stringify(fornecedores, null, 2), "utf-8");

    return true;
}

/* ================= EXCLUIR ================= */
function excluir(id) {

    const fornecedores = lerDados();

    const novaLista = fornecedores.filter(f => f.id != id);

    fs.writeFileSync(caminho, JSON.stringify(novaLista, null, 2), "utf-8");
}

/* ================= EXPORT ================= */
module.exports = {
    listar,
    salvar,
    buscarPorId,
    editar,
    excluir
};