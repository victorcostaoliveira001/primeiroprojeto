// Cada posição representa uma casa do tabuleiro.
let tabuleiro = ["", "", "", "", "", "", "", "", ""];
let jogadorAtual = "X";
let jogoAtivo = true;

// Todas as combinações possíveis para vencer
const combinacoesVitoria = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
    [0, 4, 8], [2, 4, 6] // Diagonais
];

function jogar(posicao) {
    // Não permite jogar em casa ocupada ou depois do fim
    if (!jogoAtivo || tabuleiro[posicao] !== "") {
        return;
    }

    tabuleiro[posicao] = jogadorAtual;

    const casas = document.querySelectorAll(".casa");
    casas[posicao].textContent = jogadorAtual;

    if (verificarVitoria()) {
        document.getElementById("mensagem").textContent = 
            "Jogador " + jogadorAtual + " venceu!";
        jogoAtivo = false;
    } else if (!tabuleiro.includes("")) {
        document.getElementById("mensagem").textContent = "Empate!";
        jogoAtivo = false;
    } else {
        // Troca o jogador da vez
        jogadorAtual = jogadorAtual === "X" ? "O" : "X";
        document.getElementById("mensagem").textContent = 
            "Vez do jogador " + jogadorAtual;
    }
}

function verificarVitoria() {
    // Percorre as combinações e verifica se alguma tem três símbolos iguais
    for (let combinacao of combinacoesVitoria) {
        const a = combinacao[0];
        const b = combinacao[1];
        const c = combinacao[2];

        if (tabuleiro[a] !== "" &&
            tabuleiro[a] === tabuleiro[b] &&
            tabuleiro[a] === tabuleiro[c]) {
            return true;
        }
    }

    return false;
}

function reiniciar() {
    tabuleiro = ["", "", "", "", "", "", "", "", ""];
    jogadorAtual = "X";
    jogoAtivo = true;

    document.querySelectorAll(".casa").forEach((casa) => {
        casa.textContent = "";
    });

    document.getElementById("mensagem").textContent = "Vez do jogador X";
}
