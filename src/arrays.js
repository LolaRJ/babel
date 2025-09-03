const redesSociais = ['Facebook', 'Instagram', 'Twitter'];

for (let i = 0; i < redesSociais.length; i++) {
    console.log(`Eu tenho perfil na rede social: ${redesSociais[i]}`)
}

redesSociais.forEach(function(nomeDaRedeSocial, indice) {
    console.log(`#${indice} Eu tenho perfil na rede social: ${nomeDaRedeSocial}`)
})

// Metodolo Map
const alunos = ['Gustavo', 'Julia', 'Paula', 'Wagner'];

const alunos2 = alunos.map(function(itemAtual) {
    return {
        nome: itemAtual,
        curso: 'Frontend',
    }
}) 

console.log(alunos2)

//Para Pesquisar alguma coisa dentro de algum arry:
const paula = alunos2.find(function(item) {
    return item.nome == 'Paula' //true ou false
})

console.log(paula)

//retornar indice do item:
const indiceDaPaula = alunos2.findIndex(function(item) {
    return item.nome == 'Paulo' //true ou false
})

console.log(indiceDaPaula)

//const numeros = [1, 2, 3, 4, 5]
//const dobroDosNumeros = numeros.map(function(numeroAtual) {
//    return numeroAtual * 2;
//})
//
//console.log(dobroDosNumeros)

//every:
alunos2.push ({
    nome: 'Lucio',
    curso: "Backend"
})

const todosAlunosSaoDeFrontebd = alunos2.every(function(item) {
    return item.curso === 'Frontend'
})

console.log(todosAlunosSaoDeFrontebd);

const existeAlgumaAlunoDeBackend = alunos2.some(function(item) {
    return item.curso ==='Backend' && item.curso === "Frontend"
})

console.log(existeAlgumaAlunoDeBackend);

function filtraAlunosDeBackend(aluno) {
    return aluno.curso === 'Backend';
}

const alunosDeBackend = alunos2.filter(filtraAlunosDeBackend)

console.log(alunosDeBackend)

const nums = [10, 20, 30, 10]

const soma = nums.reduce(function(acumulador, itemAtual) {
    acumulador += itemAtual;
    return acumulador
}, 0)

console.log(soma);

const nomeDosAlunos = alunos2.reduce(function(acumulador, itemAtual) {
    acumulador += `${itemAtual.nome} `;
    return acumulador;
}, '')

console.log(nomeDosAlunos)