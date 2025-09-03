const minhaFuncao = () => "Diz olá Mundo";

const retornaUmCarro = () => ({
    modelo: 'ka',
    fabricante: 'Ford'
})

console.log(minhaFuncao())
console.log(retornaUmCarro())

const carro = {
    velicidadeAtual: 40,
    acelerar: function() {
        console.log(this)
        this.velicidadeAtual += 10;
    },
    frear: () => {
        console.log(this)
        this.velicidadeAtual -= 10;
    }
}

carro.acelerar();
carro.frear();

console.log(carro.velicidadeAtual)