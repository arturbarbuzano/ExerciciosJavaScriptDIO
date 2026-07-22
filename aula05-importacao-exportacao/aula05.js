/*
Função Gets e função print

    A função gets() funciona como entrada de dados via teclado do usuário. Já a função print funciona igual ao console.log().

Importação e Exportação

    Quando queremos trabalhar de forma organizada funções e programas em diferentes arquivos mas é necessário usar elas em um único arquivo, é preciso importar elas.
    Segue o exemplo de importação no qual por meio disso é possível trabalhar com as funções de um arquivo diferente desde que no arquivo que está sendo exportado tenha:

    // No arquivo de exportação, onde a função main está sendo exportada para esse arquivo, no caso do exemplo é o arquivo aula04.js da pasta aula04-arrays-estruturas-de-repeticao
        module.exports = { main };

    // No arquivo de importação, onde a função main será utilizada
    const funcoes = require('../aula04-arrays-estruturas-de-repeticao/aula04.js');

    console.log(funcoes.main);

    // Uma outra de fazer que economiza linha de código e da na mesma é:

    const { main } = require('../aula04-arrays-estruturas-de-repeticao/aula04.js');

    console.log(main);

Exercício 1

    Uma sala contém 5 alunos e para cada aluno foi sorteado um número de 1 - 100.
    Faça um programa que receba os 5 números sorteados para os alunos e mostre
    o maior número sorteado.

    Dados de entrada
    5
    50
    10
    98
    23

    Saída:
    98
*/
    const entradas = [5,10,3,48,67];
    let index = 0;

    function gets()
    {
        const valor = entradas[index];
        index++
        return valor;

    }

    function print(texto)
    {
        console.log(texto);
    }

    const numerosSorteados = [];

    for (let i = 0; i < entradas.length; i++) {
        const numeroSorteado = gets();

        numerosSorteados.push(numeroSorteado);
       
    }

    let maiorValor = 0;

    for (let i = 0; i < numerosSorteados.length; i++) {
        const numeroSorteado = numerosSorteados[i];

        if(numeroSorteado>maiorValor)
        {
            maiorValor = numeroSorteado;
        }
        
    }

    print(maiorValor);
