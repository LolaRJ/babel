// fazendo essa função, em promise, para ficar mais leve:
//function funcaoMuitoPesada() {
//    let execucoes = 0;
//    for (let i = 0; i < 1000000000; i++) {
//        execucoes++;
//    }
//    return execucoes;
//}

//console.log("inicio")
//console.log(funcaoMuitoPesada());
//console.log("fim")

function funcaoMuitoPesada() {
    let execucoes = 0;
    for (let i = 0; i < 1000000000; i++) {
        execucoes++;
    }
    return execucoes;
}


// fazendo essa função, em promise, para ficar mais leve:

const funcaoMuitoPesadaPromise = new Promise((resolve, reject) => {
    try {
        let execucoes = 0;
        for (let i = 0; i < 1000000000; i++) {
            execucoess++;
        }
        resolve(execucoes);
    } catch(e) {
        reject('Deu erro na interação dos numeros')
    }
})

const promiseComParametros = (login, senha) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`Logado com o usuario: ${login}`)
        }, 3000)
        
    })
} 

//console.log("inicio")

async function execucaoPrincipal() {
    console.log("inicio")

    //await funcaoMuitoPesadaPromise.then(resultado => console.log(resultado)).catch(erro => console.log(erro))

    promiseComParametros('carol@gmail.com', 123456).then(resultado => {
        console.log(resultado);
    })
    
    try {
        const resultado = await funcaoMuitoPesadaPromise;
        console.log(resultado)
    } catch(e) {
        console.log(e)
    }

    console.log("fim")
}

execucaoPrincipal()