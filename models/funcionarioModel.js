// Importa módulos
const fs = require("fs");
const path = require("path");

// Caminho do JSON de funcionario
const caminho = path.join(__dirname, "../data/funcionario.json");

/* ================= LER ================= */
function lerDados() {
    try {
        if (!fs.existsSync(caminho)) {
            fs.writeFileSync(caminho, "[]", "utf-8");
        }

        const dados = fs.readFileSync(caminho, "utf-8");

        return JSON.parse(dados || "[]");

    } catch (err) {
        console.log("Erro ao ler JSON:", err);
        return [];
    }
}

/* ================= LISTAR ================= */
function listar() {
    return lerDados();
}

/* ================= SALVAR ================= */
function salvar(novoFuncionario) {

    const funcionario = lerDados();

    const novo = {
        id: funcionario.length > 0
            ? funcionario[funcionario.length - 1].id + 1
            : 1,

        nome: novoFuncionario.nome,
        email: novoFuncionario.email,
        cargo: novoFuncionario.cargo
    };

    funcionario.push(novo);

    fs.writeFileSync(caminho, JSON.stringify(funcionario, null, 2), "utf-8");
}

/* ================= BUSCAR POR ID ================= */
function buscarPorId(id) {

    const funcionario = lerDados();

    return funcionario.find(f => f.id == id);
}

/* ================= EDITAR ================= */
function editar(id, novoFuncionario) {

    const funcionario = lerDados();

    const index = funcionario.findIndex(f => f.id == id);

    if (index === -1) return false;

    funcionario[index] = {
        ...funcionario[index],
        nome: novoFuncionario.nome,
        email: novoFuncionario.email,
        cargo: novoFuncionario.cargo
    };

    fs.writeFileSync(caminho, JSON.stringify(funcionario, null, 2), "utf-8");

    return true;
}

/* ================= EXCLUIR ================= */
function excluir(id) {

    const funcionario = lerDados();

    const novaLista = funcionario.filter(f => f.id != id);

    fs.writeFileSync(caminho, JSON.stringify(novaLista, null, 2), "utf-8");

    return true;
}

/* ================= EXPORT ================= */
module.exports = {
    listar,
    salvar,
    buscarPorId,
    editar,
    excluir
};