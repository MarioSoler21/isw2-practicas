const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { calcularConsulta } = require('./consulta');

describe('calcularConsulta()', () => {
  test('adulto sin seguro, consulta general', () => {
    assert.equal(calcularConsulta({ edad: 30, tipoConsulta: 'general' }).total, 500);
  });

  test('tercera edad tiene 30% en la tarifa', () => {
    assert.equal(calcularConsulta({ edad: 60, tipoConsulta: 'general' }).total, 350);
  });

  test('niño menor de 12 tiene 20%', () => {
    assert.equal(calcularConsulta({ edad: 11, tipoConsulta: 'general' }).total, 400);
  });

  test('descuentos de edad y seguro se acumulan', () => {
    assert.equal(calcularConsulta({ edad: 70, tipoConsulta: 'emergencia', tipoSeguro: 'A' }).total, 420);
  });

  test('los exámenes no llevan descuento', () => {
    assert.equal(calcularConsulta({ edad: 65, tipoConsulta: 'general', cantidadExamenes: 3 }).total, 800);
  });

  test('exámenes negativos se ignoran', () => {
    assert.equal(calcularConsulta({ edad: 30, tipoConsulta: 'general', cantidadExamenes: -2 }).total, 500);
  });

  test('ISV 15% sobre el subtotal, con desglose', () => {
    assert.deepEqual(
      calcularConsulta({ edad: 8, tipoConsulta: 'especialista', tipoSeguro: 'B', cantidadExamenes: 1, incluirISV: true }),
      { tarifa: 800, descuentos: 320, examenes: 150, isv: 94.5, total: 724.5 },
    );
  });

  test('tipo de consulta desconocido lanza error', () => {
    assert.throws(() => calcularConsulta({ edad: 30, tipoConsulta: 'dental' }), /desconocido/);
  });

  test('edad inválida lanza error', () => {
    assert.throws(() => calcularConsulta({ edad: -1, tipoConsulta: 'general' }), /Edad inválida/);
  });
});
