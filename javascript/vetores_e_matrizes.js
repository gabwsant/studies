// ============================
// 1. MATRIZES BÁSICAS
// ============================

let salaCinema = [
  [0, 0, 1, 0], 
  [1, 0, 0, 0], 
  [0, 1, 1, 0]
];

let salaIrregular = [
  [0, 0],             
  [0, 0, 0, 0],       
  [0, 0, 0, 0, 0, 0]  
];

// ============================
// 2. MATRIZ DE OBJETOS (VIP)
// ============================

let salaVip = [
  [{status: "ocupado", preco: 100}, {status: "livre", preco: 80}],
  [{status: "livre", preco: 80}, {status: "ocupado", preco: 120}]
];

// ============================
// 3. MÉDIA DA DIAGONAL PRINCIPAL
// ============================

let soma = 0;
let quantidade = 0;

for (let i = 0; i < salaVip.length; i++) {
  if (salaVip[i][i].status === "ocupado") {
    soma += salaVip[i][i].preco;
    quantidade++;
  }
}

let media = soma / quantidade;
console.log("Média da diagonal:", media);

// ============================
// 4. NORMALIZAÇÃO DE NOMES (STRING)
// ============================

let nomesSujos = "ana, bruno, CARLOS, dEborah";

let nomesLimpos = nomesSujos
  .split(", ")
  .map(nome => {
    nome = nome.toLowerCase();
    return nome.charAt(0).toUpperCase() + nome.slice(1);
  });

console.log("Nomes formatados:", nomesLimpos);

// ============================
// 5. EXTRAIR E FORMATAR NOMES DE MATRIZ
// ============================

let salaCinema1 = [
  ["ana", null, "CARLOS"],
  [null, "dEborah", null]
];

let listaFinal = [];

for (let i = 0; i < salaCinema1.length; i++) {
  for (let j = 0; j < salaCinema1[i].length; j++) {
    let valor = salaCinema1[i][j];

    if (valor) {
      valor = valor.toLowerCase();
      valor = valor.charAt(0).toUpperCase() + valor.slice(1);
      listaFinal.push(valor);
    }
  }
}

console.log("Lista final:", listaFinal);

// ============================
// 6. FATURAMENTO POR FILEIRA
// ============================

let salaVip1 = [
  [{status: "ocupado", preco: 50}, {status: "livre", preco: 50}], 
  [{status: "ocupado", preco: 80}, {status: "ocupado", preco: 80}]
];

let faturamentoPorFileira = [];

for (let i = 0; i < salaVip1.length; i++) {
  let somaLinha = 0;

  for (let j = 0; j < salaVip1[i].length; j++) {
    if (salaVip1[i][j].status === "ocupado") {
      somaLinha += salaVip1[i][j].preco;
    }
  }

  faturamentoPorFileira.push(somaLinha);
}

console.log("Faturamento por fileira:", faturamentoPorFileira);

// ============================
// 7. Medidas de Tendência e Dispersão
// ============================

let tempos = [120, 150, 110, 130, 900, 140];

let somaDeTempos = tempos.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);

let mediaDeTempos = somaDeTempos / tempos.length;

console.log("Média de tempos: " + mediaDeTempos);

// Desvio padrão

let quadradosDasDiferencas = tempos.map(t => {
    let diferenca = t - mediaDeTempos;
    return diferenca * diferenca; 
});

let somaQuadradosDasDiferencas = quadradosDasDiferencas.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);

let variancia = somaQuadradosDasDiferencas / quadradosDasDiferencas.length;
console.log("Variância: " + variancia);

let desvio = Math.sqrt(variancia);
console.log("Desvio padrão (raiz quadrada da variância): " + desvio);