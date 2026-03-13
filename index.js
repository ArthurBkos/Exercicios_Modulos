import {declaracaovariaveis} from './ex1.js'
import {operadoresaritmeticos} from './ex2.js'
import {operadoresrelacionais} from './ex3.js'
import {operadoreslogicos} from './ex4.js'
import inquirer from 'inquirer'
import { idades } from './ex5.js'
import { mesDoAno } from './ex6.js'
import { tabuada } from './ex7.js'
import { mostrarCPF } from './ex8.js'


async function main(){

    const respostas = await inquirer.prompt([
        {
            type: "input",
            name: "idade",
            message: "Digite a sua idade:"
        },
        {
            type: "input",
            name: "mes",
            message: "Digite o número do mês:"
        },
        {
            type: "input",
            name: "numero",
            message: "Digite um número para ver a tabuada:"
        },
        {
            type: "input",
            name: "cpf",
            message: "Digite seu CPF:"
        },
        {
            type: "input",
            name: "idadeFesta",
            message: "Digite sua idade para entrar na festa:"
        },
        {
            type: "input",
            name: "convite",
            message: "Você tem convite? (sim ou não)"
        }
        
        
])

    idades(Number(respostas.idade))
    mesDoAno(Number(respostas.mes))
    tabuada(Number(respostas.numero))
    mostrarCPF(respostas.cpf)
    operadoreslogicos(Number(respostas.idadeFesta),
    respostas.convite)

}

main()

declaracaovariaveis()
operadoresaritmeticos(10, 5)
operadoresrelacionais(5, 5)
