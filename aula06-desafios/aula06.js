/* ---- DESAFIOS ----

    1- Faça um programa que receba a média de um aluno
    Caso a média seja < 5 imprima "Reprovado"
    Caso a média seja >= 5 e < 7 imprima "Recuperação"
    Caso a média seja >=7 imprima "Aprovado"

    Exemplo: 
        Entrada:
            5.5
        Saída:
            Recuperação


    let notas = [];
    let soma = 0;
    let i = 0;

    notas.push(2);

    notas.push(5);
    
    notas.push(5);

    for (i = 0; i < notas.length; i++)
    {
        soma += notas[i];
    }

    let media = soma/i;


    console.log('A média é:'+media.toFixed(2));


    if(media <5)
    {
        console.log('Reprovado');
    }
    else if(media >=5 && media<7)
    {
        console.log('Recuperação');
    }
    else{
        console.log('Aprovado');
    }

    2-Faça um programa que receba N (quantidade de números) e seus 
    respectivos valores. Imprima o maior número par e o menor número ímpar

        Exemplo:
            Entrada:
                5
                3
                4
                1
                10
                8

            Saída:
                Maior número par: 10
                Menor número ímpar: 1


        const entradas = [-1,10,3,47,70];
            let index = 0;
            let maiorPar = 0;
            let menorImpar = 0;

            function gets()
            {
                const valor = entradas[index];
                index++
                return valor;

            }

            for (let i = 0; i < entradas.length; i++) {
                const entrada = gets();

                if(entrada%2==0)
                {
                    if(entrada>maiorPar)
                    {
                        maiorPar = entrada;
                    }
                    
                }
                else{
                    if(entrada<menorImpar)
                    {
                        menorImpar = entrada;
                    }
                }

            }

            console.log('Maior número par:'+maiorPar);
            console.log('Menor número ímpar:'+menorImpar);

    3- Faça um programa que calcule e imprima o salário a ser
    transferido para um funcionário. Para realizar o cálculo 
    receba o valor bruto do salário e o adicional dos benefícios.
    O salário a ser transferido é calculado da seguinte maneira:

    valor bruto do salário - percentual do imposto mediante
    a faixa salarial + adicional dos benefícios


    Para calcular o percentual de imposto, segue as aliquotas:

        De R$ 0.00 a R$ 1100.00 = 5.00%
        De R$ 1100.01 a R$ 2500.00 = 10.00%
        Maior que R$ 2500.00 = 15.00%

    Exemplo:
        Entrada:
            2000
            250
        
        Saída:
            2050.00

*/

    let salarioBruto = 2000;
    let adicional = 250;
    let percentual;
    let salario;


    if(salarioBruto > 0 && salarioBruto <= 1100)
    {
        percentual = salarioBruto*0.05;
    }
    else if(salarioBruto >= 1100.01 && salarioBruto <= 2500.00)
    {
        percentual = salarioBruto*0.10;    
    }
    else{
        percentual = salarioBruto*0.15;
    }

    salario = salarioBruto - percentual + adicional;

    console.log('O salário é: R$ '+salario.toFixed(2));
