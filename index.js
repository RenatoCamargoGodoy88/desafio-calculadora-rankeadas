// Desafio 2: Calculadora de Partidas Rankeadas - DIO

// Função para calcular o saldo e determinar o nível
function calcularRank(vitorias, derrotas) {
    // Calcula o saldo de rankeadas
    let saldoVitorias = vitorias - derrotas;
    let nivel = "";

    // Estrutura de decisão para determinar o nível
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }

    // Retorna o saldo e o nível
    return { saldoVitorias, nivel };
}

// Testando a função com diferentes valores
let vitorias = 75;
let derrotas = 20;

let resultado = calcularRank(vitorias, derrotas);

// Saída
console.log(`O Herói tem de saldo de ${resultado.saldoVitorias} está no nível de ${resultado.nivel}`);