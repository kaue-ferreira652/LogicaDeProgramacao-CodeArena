const readline = require('readline-sync')

let nome = readline.question('Informe o seu nome: ')
let cargo = readline.question('Informe o seu cargo: ')
let salarioBase = readline.questionFloat('Informe o seu sálario: ')
let resultadoAlcançado = readline.questionFloat('Resultado alcançado: ')
let metaMensal = 10000
let percentual = (resultadoAlcançado / metaMensal) * 100
let desempenho = (resultadoAlcançado / metaMensal) * 100

if(resultadoAlcançado >= metaMensal){
    console.log("Você alcançou a meta")
}else{
    console.log(`Você não alcançou a meta`)
    console.log(`${percentual}% a baixo da meta`)
}if (desempenho >= 100){
    console.log("Excelente!")
}else{ (desempenho >= 70)
    console.log("Satisfatório!")
} if (desempenho <= 70){
    console.log("Insuficiente!")
}

