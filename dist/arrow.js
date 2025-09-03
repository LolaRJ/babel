"use strict";

var _this = void 0;
var minhaFuncao = function minhaFuncao() {
  return "Diz olá Mundo";
};
var retornaUmCarro = function retornaUmCarro() {
  return {
    modelo: 'ka',
    fabricante: 'Ford'
  };
};
console.log(minhaFuncao());
console.log(retornaUmCarro());
var carro = {
  velicidadeAtual: 40,
  acelerar: function acelerar() {
    console.log(this);
    this.velicidadeAtual += 10;
  },
  frear: function frear() {
    console.log(_this);
    _this.velicidadeAtual -= 10;
  }
};
carro.acelerar();
carro.frear();
console.log(carro.velicidadeAtual);