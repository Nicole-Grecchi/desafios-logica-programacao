const calcularMDC = require('./desafio1.js → mdc.js');
test('deve calcular o MDC de dois números', () => {
    expect(calcularMDC(12, 18)).toBe(6);
});

test('deve calcular o MDC quando os números são iguais', () => {
    expect(calcularMDC(10, 10)).toBe(10);
});

test('deve calcular o MDC de números maiores', () => {
    expect(calcularMDC(48, 18)).toBe(6);
});