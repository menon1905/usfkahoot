export const questions = [
  {
    id: 1,
    question: "Em uma população, sabe-se que 32,5% dos indivíduos desenvolvem atividades profissionais informais. Para uma população composta por 6000 indivíduos, calcule a estimativa de pessoas nesta condição.",
    options: ["2150 pessoas.", "2250 pessoas.", "1950 pessoas.", "1650 pessoas.", "2020 pessoas."],
    answer: "1950 pessoas.",
    explanation: "32,5% de 6000 = 0,325 * 6000 = 1950 pessoas."
  },
  {
    id: 2,
    question: "Uma empresa modelou o preço unitário de venda p e a quantidade vendida q em função do tempo t, conforme as expressões abaixo: p = 2t² - 2t e q = 10t + 5. Sabendo que a receita total é obtida por meio de p * q, a expressão que representa o valor da venda total é:",
    options: ["20t³ + 20t² - 20t", "20t³ - 10t² - 10t", "20t³ - 10t²", "10t³ - 20t² - 10", "10t² - 10t"],
    answer: "20t³ - 10t² - 10t",
    explanation: "(2t² - 2t)(10t + 5) = 20t³ + 10t² - 20t² - 10t = 20t³ - 10t² - 10t"
  },
  {
    id: 3,
    question: "Aplicando a propriedade distributiva a expressão algébrica abaixo, podemos afirmar que um possível resultado encontrado é: (3x³ + 2x)(x² + 3)",
    options: ["4x⁴ + 8x³ + 6", "3x⁵ + 11x³ + 6x", "4x⁵ + 12x² + 10x", "10x⁴ + 10x³ + 6", "3x³ + 9x² + 2x"],
    answer: "3x⁵ + 11x³ + 6x",
    explanation: "3x³(x²) + 3x³(3) + 2x(x²) + 2x(3) = 3x⁵ + 9x³ + 2x³ + 6x = 3x⁵ + 11x³ + 6x"
  },
  {
    id: 4,
    question: "C(x) = 500 + 0,5x². Considere as afirmações:\nI. O custo fixo da produção é de R$ 500,00.\nII. O custo total de produção de 10 unidades é R$ 600,00.\nIII. A taxa de variação do custo total quando a produção aumenta de 10 para 15 unidades é de R$ 12,50 por unidade.\nIV. O custo total de produção de 20 unidades é R$ 700,00.\nV. O custo total de produção de 15 unidades é de R$ 1.125,00.\nEstão corretas apenas as afirmações:",
    options: ["II, IV e V", "I, III e IV", "I, II e V", "III, IV e V", "I, III e V"],
    answer: "I, III e IV",
    explanation: "I: C(0)=500 (Ok)\nII: C(10)=500+0,5(100)=550 (Errada)\nIII: (C(15)-C(10))/5 = (612,5-550)/5 = 12,5 (Ok)\nIV: C(20)=500+0,5(400)=700 (Ok)\nV: C(15)=612,5 (Errada)"
  },
  {
    id: 5,
    question: "Após sofrer um aumento de 7,9%, o preço para compra da unidade de determinado insumo passou a ser R$ 139,25. Calcule o valor de compra antes do aumento.",
    options: ["131,25.", "129,05.", "126,46.", "130,99.", "125,39."],
    answer: "129,05.",
    explanation: "x * 1,079 = 139,25 => x = 139,25 / 1,079 = 129,05"
  },
  {
    id: 6,
    question: "Ao realizar um inventário no estoque de uma empresa, constatou-se que havia 628 unidades do produto A e 1393 unidades do produto B. Sabe-se que são produzidas 9 unidades/hora do produto A e 5 unidades/hora do produto B. A partir desta informação, é possível afirmar que o estoque do produto A será maior que o estoque do produto B, quanto o tempo (em horas) t for:",
    options: ["t > 215,25", "t > 133,25", "t > 191,25", "t > 143,25", "t > 155,25"],
    answer: "t > 191,25",
    explanation: "628 + 9t > 1393 + 5t => 4t > 765 => t > 191,25"
  },
  {
    id: 7,
    question: "Analisando a inequação 3x - 7 < 15, assinale a alternativa que se apresenta como uma possível solução para a desigualdade.",
    options: ["59/8", "73/9", "55/8", "53/4", "34/3"],
    answer: "55/8",
    explanation: "3x < 22 => x < 7,33... Como 55/8 = 6,875, ela é uma solução possível."
  },
  {
    id: 8,
    question: "Em um terreno retangular temos como largura 2x+3 e comprimento x-1. Para que a área deste terreno seja superior a 297 u², calcule o intervalo de valores possíveis para x:",
    options: ["x > 10", "x > 7", "x > 8", "x > 12", "x > 9"],
    answer: "x > 12",
    explanation: "(2x+3)(x-1) > 297 => 2x² + x - 3 > 297 => 2x² + x - 300 > 0. Resolvendo a raiz positiva: x = 12."
  },
  {
    id: 9,
    question: "Sabe-se que um retângulo possui medidas de largura (31x/5 + 109/12) e de comprimento (4x + 10). Sabendo que o perímetro de um polígono pode ser calculado pela soma das medidas dos lados que o compõe, para que o perímetro possa ser maior que 120 unidades, qual deve ser o intervalo de x utilizado:",
    options: ["x > 7,6", "x > 3,6", "x > 7,3", "x > 4,01", "x < 6,5"],
    answer: "x > 4,01",
    explanation: "2 * (31x/5 + 109/12 + 4x + 10) > 120 => x > 4,01"
  },
  {
    id: 10,
    question: "Analisando a inequação 7x + 14 >= -33, assinale a alternativa que se apresenta como uma possível solução para a desigualdade.",
    options: ["-7,2", "-8,5", "-6,7", "-6,9", "-7,9"],
    answer: "-6,7",
    explanation: "7x >= -47 => x >= -6,71... Portanto, -6,7 é uma solução possível."
  },
  {
    id: 11,
    question: "Qual é a solução da seguinte equação exponencial: (1/343)^(2x) = 49",
    options: ["-1/3", "3/5", "-2/3", "2/7", "-2/5"],
    answer: "-1/3",
    explanation: "(7⁻³)^(2x) = 7² => 7⁻⁶ˣ = 7² => -6x = 2 => x = -1/3"
  },
  {
    id: 12,
    question: "Tempo necessário (em anos) para que o investimento dobre de valor: T = ln 2 / r. Se a taxa de crescimento anual (r) é de 8% (0,08), qual é o tempo aproximado?",
    options: ["6,69 anos", "5,73 anos", "7,25 anos", "6,17 anos", "8,66 anos"],
    answer: "8,66 anos",
    explanation: "T = 0,6931 / 0,08 = 8,66375 anos."
  },
  {
    id: 13,
    question: "Em um processo produtivo: custo fixo Cf = 4000, custo variável v = 13,50, venda p = 49,00. Para uma demanda de 750 unidades, o custo médio mensal unitário é:",
    options: ["20,98", "17,25", "19,82", "15,75", "18,83"],
    answer: "18,83",
    explanation: "Custo Total = 4000 + (13,5 * 750) = 14125. Custo Médio = 14125 / 750 = 18,83."
  },
  {
    id: 14,
    question: "N(t) = No * e^(kt). Sabendo que No = 100, e = 2,7 e adopting k = 0,1, qual a quantidade de unidades após 6 meses (t=6)?",
    options: ["210", "159", "165", "193", "181"],
    answer: "181",
    explanation: "N(6) = 100 * (2,7)^(0,1 * 6) = 100 * 2,7^0,6 ≈ 100 * 1,81 = 181."
  },
  {
    id: 15,
    question: "N(t) = No * log(1 + Kt). Se No = 100 e após 4 horas (t=4), N(4) = 500 clientes foram alcançados, qual é o valor de K?",
    options: ["28999,65", "26999,75", "23999,65", "24999,75", "25999,60"],
    answer: "24999,75",
    explanation: "500 = 100 * log10(1 + 4K) => 5 = log10(1 + 4K) => 10⁵ = 1 + 4K => K = 99999 / 4 = 24999,75."
  }
];
