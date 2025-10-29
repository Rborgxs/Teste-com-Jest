const {
  soma,
  subtracao,
  multiplicacao,
  divisao,
  resto,
  potenciacao,
  raizQuadrada
} = require('../src/calculadora');

// FUNÇÃO SOMA
describe('Função soma', () => {
  test('deve retornar a soma de dois números positivos', () => {
    expect(soma(5, 3)).toBe(8);
  });

  test('deve retornar a soma de um número positivo e um negativo', () => {
    expect(soma(10, -5)).toBe(5);
  });
});

// FUNÇÃO SUBTRAÇÃO
describe('Função subtracao', () => {
  test('deve retornar a diferença de dois números', () => {
    expect(subtracao(10, 4)).toBe(6);
  });

  test('deve retornar a diferença com resultado negativo', () => {
    expect(subtracao(5, 12)).toBe(-7);
  });
});

// FUNÇÃO MULTIPLICAÇÃO
describe('Função multiplicacao', () => {
  test('deve retornar o produto de dois números', () => {
    expect(multiplicacao(4, 5)).toBe(20);
  });

  test('deve retornar 0 ao multiplicar por 0', () => {
    expect(multiplicacao(100, 0)).toBe(0);
  });
});

// FUNÇÃO DIVISÃO
describe('Função divisao', () => {
  test('deve retornar o quociente de dois números', () => {
    expect(divisao(10, 2)).toBe(5);
  });
  test('deve lançar erro ao tentar dividir por zero', () => {
    expect(() => divisao(10, 0)).toThrow('Divisão por zero não é permitida.');
  });
});

// FUNÇÃO RESTO
describe('Função resto', () => {
  test('deve retornar o resto da divisão', () => {
    expect(resto(10, 3)).toBe(1);
  });
  test('deve lançar erro ao tentar calcular o resto por zero', () => {
    expect(() => resto(10, 0)).toThrow('Divisão por zero não é permitida.');
  });
});

// FUNÇÃO POTÊNCIA
describe('Função potenciacao', () => {
  test('deve retornar a base elevada ao expoente', () => {
    expect(potenciacao(2, 3)).toBe(8);
  });
  test('deve retornar 1 para expoente 0', () => {
    expect(potenciacao(5, 0)).toBe(1);
  });
});

// FUNÇÃO RAIZ QUADRADA
describe('Função raizQuadrada', () => {
  test('deve retornar a raiz quadrada de um número positivo', () => {
    expect(raizQuadrada(9)).toBe(3);
  });
  test('deve lançar erro ao tentar calcular a raiz quadrada de número negativo', () => {
    expect(() => raizQuadrada(-1)).toThrow('Não é possível calcular a raiz quadrada de número negativo.');
  });
  test('deve retornar 0 para a raiz quadrada de 0', () => {
    expect(raizQuadrada(0)).toBe(0);
  });
});