// Importa módulos
const fs = require("fs");
const path = require("path");

// Caminho do JSON de clientes
const caminho = path.join(__dirname, "../data/cliente.json");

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
function salvar(novoCliente) {

    const clientes = lerDados();

    const novo = {
        id: clientes.length > 0
            ? clientes[clientes.length - 1].id + 1
            : 1,

        nome: novoCliente.nome,
        cpf: novoCliente.cpf   // ✅ TROCA CNPJ → CPF
    };

    clientes.push(novo);

    fs.writeFileSync(caminho, JSON.stringify(clientes, null, 2), "utf-8");
}

/* ================= BUSCAR ================= */
function buscarPorId(id) {

    const clientes = lerDados();

    return clientes.find(c => c.id == id);
}

/* ================= EDITAR ================= */
function editar(id, novoCliente) {

    const clientes = lerDados();

    const index = clientes.findIndex(c => c.id == id);

    if (index === -1) return false;

    clientes[index].nome = novoCliente.nome;
    clientes[index].cpf = novoCliente.cpf; // ✅ TROCA CNPJ → CPF

    fs.writeFileSync(caminho, JSON.stringify(clientes, null, 2), "utf-8");

    return true;
}

/* ================= EXCLUIR ================= */
function excluir(id) {

    const clientes = lerDados();

    const novaLista = clientes.filter(c => c.id != id);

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