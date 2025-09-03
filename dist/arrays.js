"use strict";

var redesSociais = ['Facebook', 'Instagram', 'Twitter'];
for (var i = 0; i < redesSociais.length; i++) {
  console.log("Eu tenho perfil na rede social: ".concat(redesSociais[i]));
}
redesSociais.forEach(function (nomeDaRedeSocial, indice) {
  console.log("#".concat(indice, " Eu tenho perfil na rede social: ").concat(nomeDaRedeSocial));
});

// Metodolo Map
var alunos = ['Gustavo', 'Julia', 'Paula', 'Wagner'];
var alunos2 = alunos.map(function (itemAtual) {
  return {
    nome: itemAtual,
    curso: 'Frontend'
  };
});
console.log(alunos2);

//Para Pesquisar alguma coisa dentro de algum arry:
var paula = alunos2.find(function (item) {
  return item.nome == 'Paula'; //true ou false
});
console.log(paula);

//retornar indice do item:
var indiceDaPaula = alunos2.findIndex(function (item) {
  return item.nome == 'Paulo'; //true ou false
});
console.log(indiceDaPaula);

//const numeros = [1, 2, 3, 4, 5]
//const dobroDosNumeros = numeros.map(function(numeroAtual) {
//    return numeroAtual * 2;
//})
//
//console.log(dobroDosNumeros)

//every:
alunos2.push({
  nome: 'Lucio',
  curso: "Backend"
});
var todosAlunosSaoDeFrontebd = alunos2.every(function (item) {
  return item.curso === 'Frontend';
});
console.log(todosAlunosSaoDeFrontebd);
var existeAlgumaAlunoDeBackend = alunos2.some(function (item) {
  return item.curso === 'Backend' && item.curso === "Frontend";
});
console.log(existeAlgumaAlunoDeBackend);
function filtraAlunosDeBackend(aluno) {
  return aluno.curso === 'Backend';
}
var alunosDeBackend = alunos2.filter(filtraAlunosDeBackend);
console.log(alunosDeBackend);
var nums = [10, 20, 30, 10];
var soma = nums.reduce(function (acumulador, itemAtual) {
  acumulador += itemAtual;
  return acumulador;
}, 0);
console.log(soma);
var nomeDosAlunos = alunos2.reduce(function (acumulador, itemAtual) {
  acumulador += "".concat(itemAtual.nome, " ");
  return acumulador;
}, '');
console.log(nomeDosAlunos);