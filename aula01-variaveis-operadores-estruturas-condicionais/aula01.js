/*
Declaração de váriáveis 

    let variavel = 10; // let é um tipo de variável que pode mudar seu valor depois, se restringe a qualquer tipo de bloco

    variavel = 20;

    const pi = 3.14; // const é um tipo de variável que é constante e não pode mudar seu valor depois, se restringe a qualquer tipo de bloco

    var variavel = 5; // var é um tipo de variável que funciona como um let só que a diferença é que
    // o var se restringe a um bloco de função e ele vaza e ao bloco global que no caso ele aplica o hoisting
    // que é um comportamento do JavaScript que "move" as declarações de variáveis e funções para o topo do seu escopo antes da execução do código
    
    let receba = true; // variável booleana que aceita só false ou true

Diferença de '',"" e ``

    // Aspas Simples '' e Duplas "" na verdade são totalmente iguais.
    // Se o seu texto precisa conter aspas simples, você usa aspas 
    // duplas por fora ("O 'olá' funciona") para evitar erros. Se 
    // precisa de aspas duplas, usa as simples por fora ('Ela disse 
    // "olá"') Não aceitam quebras de linha diretas no código e 
    // não deixam colocar variáveis direto no meio do texto sem 
    // usar o sinal de mais (+)

    // Template Literals ``Permitem colocar o valor de uma variável ou conta 
    // matemática direto no texto usando ${} (exemplo: `Olá, ${nome}`).
    // Permitem escrever textos que ocupam várias linhas no código sem precisar de códigos especiais de quebra de linha.

Operadores 

    = é atribuição
    + é adição
    - é subtração
    * é multiplicação
    / é divisão

    == usado em condicionais, converte texto pra número, por exemplo '0' para 0
    === usado em condicionais, mas não converte texto pra número, se não for texto não trata como texto

Comandos 

    console.log('Olá mundo'); // Comando que mostra na tela.
    console.log(variavel);

Exercicio 1

    Faça um programa para calcular o valor de uma viagem

    Você terá 3 variáveis. Sendo elas:
    1 - Preço do combustível;
    2 - Gasto médio de combustível de carro por KM;
    3 - Distância em KM da viagem;


    let preco = 6.28;
    let gastomedio = 12;
    let distancia = 85.8;

    let quantidadeLitros = distancia/gastomedio;

    let resultado = quantidadeLitros*preco;

    console.log('O valor da viagem é:R$'+resultado.toFixed(2)); // toFixed arrendonda para somente 2 duas casas decimais nesses caso

Estruturas Condicionais

    let variavel = 1;

    if(variavel==1)
    {
        console.log('Váriavel é igual a um.');
    }

    else
    {
        console.log('Váriavel não é igual a um.');
    }

    switch (variavel) {
        case variavel == 1:
            console.log('Váriavel é igual a um.');
            break;
        default:
            console.log('Váriavel não é igual a um.');
            break;
    }

    variavel == 1 ? console.log('Váriavel é igual a um.') : console.log('Váriavel não é igual a um.');

    let num = 2;

    if(num===0)
    {
        console.log('Zero');
    }
    else if(num%2===0)
    {
        console.log('Par');
    }
    else{
        console.log('Ímpar');
    }

Exercício 2

    Faça um programa para calcular o valor de uma viagem.

    Você terá 5 variáveis. Sendo elas:
        1 - Preço do etanol;
        2 - Preço da gasolina;
        3 - O tipo de combustível que está no seu carro;
        4 - Gasto médio de combustível do carro por KM;
        5 - Distância em KM da viagem;

    Imprima no console o valor que será gasto para realizar esta viagem.

    let etanol = 4.07;
    let gasolina = 6.28;
    let tipoCombustivel = 'Gasolina'; // String pode ser aspas simples, aspas duplas e crase
    let gastomedio = 12;
    let distancia = 85.8;

    LitrosConsumidos = distancia / gastomedio;

    if (tipoCombustivel === 'Gasolina') {
        resultado = LitrosConsumidos * gasolina;

        console.log('O seu combustível é gasolina.');
    }
    else {
        resultado = LitrosConsumidos * etanol;

        console.log('O seu combustível é etanol.');
    }

    console.log('O preço é: R$' + resultado.toFixed(2));

Exercício 3

    Faça um algoritmo que dado as 3 notas tiradas por um aluno em um semestre da faculdade
    calcule e imprima sua média e a sua classificação conforme a tabela abaixo.

    Média = (nota 1 + nota 2 + nota 3) / 3;

    Classificação:
    - Média menor que 5, reprovação;
    - Média entre 5 e 7, recuperação;
    - Média acima de 7, passou de semestre;

    const num1 = 7;
    const num2 = 7;
    const num3 = 8;

    const media = (num1 + num2 + num3)/3;

    if(media < 5)
    {
        console.log('Sua média é:'+media.toFixed(2));
        console.log('Média menor que 5, reprovação');
    }
    else if(media >= 5 && media < 7)
    {
        console.log('Sua média é:'+media.toFixed(2));
        console.log('Média entre 5 e 7, recuperação');
    }
    else{
        console.log('Sua média é:'+media.toFixed(2));
        console.log('Média acima de 7, passou de semestre');
    }

Exercicio 4

    O IMC - Índice de Massa Corporal é um critério da Organização Mundial da Saúde
    para dar uma indicação sobre a condição de peso de uma pessoa adulta.

    Fórmula do IMC:
    IMC = peso / (altura * altura)

    Elabore um algoritmo que dado o peso e a altura de um adulto mostre
    sua condição de acordo com a tabela abaixo.

    IMC em adultos condição:
    - Abaixo de 18.5 Abaixo peso;
    - Entre 18.5 e 25 Peso normal;
    - Entre 25 e 30 Acima do peso;
    - Entre 30 e 40 Obeso;
    - Acima de 40 Obesidade Grave;

    const altura = 1.68;
    const peso = 58;

    const IMC = peso / Math.pow(altura, 2);

    console.log('Seu IMC é:'+IMC);

    if(IMC<18.5)
    {
        console.log('Abaixo do peso');
    }
    else if(IMC>=18.5 && IMC<25)
    {
        console.log('Peso Normal');
    }
    else if(IMC>=25 && IMC <30)
    {
        console.log('Acima do peso');
    }
    else if(IMC>=30 && IMC<40)
    {
        console.log('Obeso');
    }
    else{
        console.log('Obesidade Grave');
    }

Exercício 5

    Elabore um algoritmo que calcule o que deve ser pago por um produto,
    considerando o preço normal de etiqueta e a escolha da condição de pagamento.
    Utilize os códigos da tabela a seguir para ler qual é a condição de pagamento
    escolhida e efetuar o cálculo adequado.

    Código Condição de pagamento:
    - À vista Débito, recebe 10% de desconto;
    - À vista no Dinheiro ou PIX, recebe 15% de desconto;
    - Em duas vezes, preço normal de etiqueta sem juros;
    - Acima de duas vezes, preço normal de etiqueta mais juros de 10%;

*/
    const precoNormal = 50;
    let condicao = 'Débito';
    let precoTotal;

    if(condicao==='Débito')
    {
        precoTotal = precoNormal*0.9;
    }
    else if(condicao==='Dinheiro ou PIX')
    {
        precoTotal = precoNormal*0.85;
    }
    else if(condicao==='Duas Vezes')
    {
        precoTotal = precoNormal;
    }
    else{
        precoTotal = precoNormal*1.10;
    }

    console.log('O valor do produto é: R$'+precoTotal.toFixed(2));

