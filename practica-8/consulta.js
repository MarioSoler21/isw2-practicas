// Práctica 8 · Lógica de la calculadora de consulta (reutiliza las reglas
// de sano.js de la práctica 5). Funciona en el navegador y en Node (tests).
(function (global) {
  'use strict';

  const TARIFA_POR_TIPO_CONSULTA = Object.freeze({
    general: 500,
    especialista: 800,
    emergencia: 1200,
  });

  const COSTO_POR_EXAMEN = 150;
  const TASA_ISV = 0.15;
  const EDAD_TERCERA_EDAD = 60;
  const EDAD_LIMITE_NINEZ = 12;
  const DESCUENTO_TERCERA_EDAD = 0.3;
  const DESCUENTO_NINEZ = 0.2;
  const DESCUENTO_POR_TIPO_SEGURO = Object.freeze({ A: 0.5, B: 0.25 });

  function tarifaBase(tipoConsulta) {
    const tarifa = TARIFA_POR_TIPO_CONSULTA[tipoConsulta];
    if (tarifa === undefined) {
      throw new Error('Tipo de consulta desconocido: ' + tipoConsulta);
    }
    return tarifa;
  }

  function descuentoPorEdad(edad) {
    if (!Number.isFinite(edad) || edad < 0) {
      throw new Error('Edad inválida: ' + edad);
    }
    if (edad >= EDAD_TERCERA_EDAD) return DESCUENTO_TERCERA_EDAD;
    if (edad < EDAD_LIMITE_NINEZ) return DESCUENTO_NINEZ;
    return 0;
  }

  function descuentoPorSeguro(tipoSeguro) {
    return DESCUENTO_POR_TIPO_SEGURO[tipoSeguro] || 0;
  }

  const redondear = (monto) => Math.round(monto * 100) / 100;

  /**
   * Devuelve el desglose del cobro de una consulta.
   * Los descuentos solo aplican a la tarifa; el ISV va al final.
   */
  function calcularConsulta({ edad, tipoConsulta, tipoSeguro = 'ninguno', cantidadExamenes = 0, incluirISV = false }) {
    const tarifa = tarifaBase(tipoConsulta);
    const consulta = [descuentoPorEdad(edad), descuentoPorSeguro(tipoSeguro)]
      .reduce((monto, descuento) => monto * (1 - descuento), tarifa);
    const examenes = Math.max(Math.trunc(cantidadExamenes) || 0, 0) * COSTO_POR_EXAMEN;
    const subtotal = consulta + examenes;
    const isv = incluirISV ? subtotal * TASA_ISV : 0;

    return {
      tarifa: redondear(tarifa),
      descuentos: redondear(tarifa - consulta),
      examenes: redondear(examenes),
      isv: redondear(isv),
      total: redondear(subtotal + isv),
    };
  }

  const api = { calcularConsulta, TARIFA_POR_TIPO_CONSULTA };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.Consulta = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
