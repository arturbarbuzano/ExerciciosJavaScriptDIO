/* 
Funções

    As funções são blocos de código reutilizáveis projetados para executar uma tarefa específica. 
    Elas ajudam a modularizar o código, evitando repetições desnecessárias e tornando o programa mais legível e fácil de manter.

    function teste(){
        console.log('Chamando teste');
    }

    teste();

    Agora com parâmetros

    function teste(name){
        console.log('Chamando o: '+name);
    }

    teste('Artur');

    Agora com retorno

    function teste(valor){
        return valor * valor;
    }

    const quadrado = teste(10);
    console.log(quadrado);

    Função imediatamente invocada - coloca entre parênteses ela toda e invoca depois com parênteses ponto vírgula,
    pode tirar até o nome dela
 
    (function main(){
        console.log('Olá mundo');
    })();
   
    (function(){
        console.log('Olá mundo');
    })(); // igual à anterior
    
Exercício 1 - Escreve Nome

    function escrevaNome(nome){
        console.log('Seu nome é: '+nome);
    }

    function main(){
        const nome = 'Artur';
        escrevaNome(nome);
    }

    main();

Exercício 2 - Verificar se é maior de idade

    function verificarIdade(idade){

        console.log('Sua idade é: '+idade);

        if(idade<18){
            console.log('Você é menor de idade');
        }
        else{
            console.log('Você é maior de idade');
        }

    }

    function main(){
        const idade = 17;
        
        verificarIdade(idade);
    }

    main();

*/

