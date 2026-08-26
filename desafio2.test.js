const encontrarIndices = require('./desafio2.js → maiorMenor.js');

test('deve encontrar os índices do maior e do menor número', () => {
    expect(encontrarIndices([10, 5, 8, 20, 3])).toEqual({
        indiceMaior: 3,
        indiceMenor: 4
    });
});

test('deve encontrar os índices corretamente em outro conjunto', () => {
    expect(encontrarIndices([7, 2, 15, 4, 9])).toEqual({
        indiceMaior: 2,
        indiceMenor: 1
    });
});