"use strict";

var alunos = [{
  nome: "Ana",
  nota: 8
}, {
  nome: "Bruno",
  nota: 5
}, {
  nome: "Carlos",
  nota: 6
}, {
  nome: "Diana",
  nota: 9
}, {
  nome: "Eduardo",
  nota: 4
}];
function filtrarAprovados(lista) {
  return lista.filter(function (aluno) {
    return aluno.nota >= 6;
  });
}
var aprovados = filtrarAprovados(alunos);
console.log(aprovados);