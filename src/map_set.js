let meuMap = new Map() ;
meuMap.set("nome", "carol");
meuMap.set("stack", "html, css, js");

console.log(meuMap);

const nome = meuMap.get("nome");

console.log(nome);

console.log (meuMap.size)

console.log(meuMap.has("sobrenome"))

//fazer limpeza do map:
//meuMap.clear()

console.log (meuMap.size)

//Para fazer interação
for (let chave of meuMap.keys()) {
    console.log(chave);
}

for (let valor of meuMap.values()) {
    console.log(valor);
}    

for (let [chave, valor] of meuMap.entries()) {
    console.log(`${chave}: ${valor}`);
} 

//como remover um item dentro do map:

meuMap.delete("stack");

console.log(meuMap)

const cpfs = new Set();

cpfs.add('12345678912')
cpfs.add('12547893214')
cpfs.add('22578965471')

console.log(cpfs)

console.log(cpfs.keys())
console.log(cpfs.values())

cpfs.forEach((valor) => {
    console.log(valor)
})

const array = ['Carol Fernandes', 'Jose Paulo', 'Maria Isabel', 'Lucas', 'Carol Fernandes', 'Lucas']

const arrayComoSet = new Set([...array]) 

const arraySemItensDuplicados = [...arrayComoSet]

console.log(arrayComoSet)
console.log(arraySemItensDuplicados)