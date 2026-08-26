const somaMultiplos = require('./desafio3.js → somaMultiplos.js');
test('deve somar os múltiplos de 5 ou 7 abaixo de 1000', () => {
    expect(somaMultiplos()).toBe(156361);
});