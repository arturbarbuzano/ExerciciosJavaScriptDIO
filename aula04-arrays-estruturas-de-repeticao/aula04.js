/*
Arrays

    Arrays são estruturas de dados fundamentais que armazenam múltiplos valores em uma única variável, organizados de forma contígua 
    na memória e acessados por um índice numérico, geralmente começando em 0

    const alunos = ['Artur','Carolina','João'];

    alunos.push('Renan'); // Adiciona itens no array dinamicamente no final

    alunos[4] = 'Renan'; // Adiciona diretamente na posição especificada

    console.log(alunos[0]);

    console.log(alunos.pop()); // pop remove o último item do array

    console.log(alunos.length); // ver tamanho do array

For

    Estrutura de repetição bastante utilizada para percorrer posição de uma lista. Utiliza variável auxiliar, geralmente chamda de i para indicar posição.

    for (let i = 0; i < 10; i++) {
        console.log(i);
        
    }

    
    const nome ='Receba Jr';

    for (let i = 0; i < nome.length; i++) {
        console.log(nome[i]);
        
    }

    let x = 0;

    while(x < nome.length) {
        console.log(nome[i]);
        x++;
    }

    const notas = [];

    notas.push(5);
    notas.push(10);
    notas.push(10);

    let soma = 0;

    for (let i= 0; i < notas.length; i++) {
        const nota = notas[i];
        soma += nota;
    }

    const media = soma/ notas.length;
    console.log('A média é: '+media.toFixed(2));

Exercício 1

    Crie um programa que dado o número imprima sua tabuada.

    const num = 2;

    console.log('--- TABUDA ---');

    for (let i = 0; i <= 10; i++) {
        
        resultado = num*i;
        console.log('2 X '+i+':'+resultado);  
    }

Exercício 2

    Crie um programa que seja capaz de percorrer uma lista de números, imprima cada número par encontrado
 */
    function main(){
    
        const lista = [];

        lista.push(7);
        lista.push(5);
        lista.push(8);
        lista.push(8);
        lista.push(2);
        lista.push(0);
        lista.push(1);

        for (let i = 0; i < lista.length; i++) {
            
            if(lista[i]%2===0)
            {
                console.log('Posição: '+i+' Número: '+lista[i]);
            }
            
        }
    }

    main();

    module.exports = { main };
    