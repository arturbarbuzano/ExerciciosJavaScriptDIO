/* 
Objetos

    Objetos são coleções de chave e valor, um exemplo bem simples de objeto é o console.log, no qual o console é o objeto e log é o método,
    segue a estrutura:

    const artur = {
        nome: 'Artur Costa',
        idade: 20
    };

    console.log(artur.nome);
    console.log(artur.idade);
    console.log(artur);

    // É possível incrementar e decrementar dinamicamente

    artur.altura = 1.68;

    delete artur.idade;

    console.log(artur);

    // Criar métodos dentro do objeto

    const artur = {
        nome: 'Artur Costa',
        idade: 20,

        descreva: function (){
            console.log(`Meu nome é ${this.nome} e minha idade é ${this.idade}`);
        }
    };

    artur.descreva();

    // É possível substituir o método e os valores

    artur.nome = 'Artur Barbuzano';
    artur.idade = 21;
    artur.descreva = function(){
        console.log('Meu nome é '+artur.nome+ ' e tenho '+artur.idade);
    }

    artur.descreva();
    
    

Classe

    É um modelo para criar os objetos, permitindo definir propriedades e métodos de forma estruturada e reutilizável.

    class Pessoa{
        nome;
        idade;

        descrever(){
            console.log(`Meu nome é ${this.nome} e minha idade é ${this.idade}`);
        }
    }

    const artur = new Pessoa(); // Instanciando objeto
    artur.nome = 'Artur';
    artur.idade = 20;

    const caio = new Pessoa();
    caio.nome = 'Caio';
    caio.idade = 24;

    artur.descrever();
    caio.descrever();

    // Constructor inicializa atributos e define valores iniciais.

    class Pessoa{
        nome;
        idade;

        constructor(nome, idade){
            this.nome = nome;
            this.idade = idade;
            this.anoDeNascimento = 2026 - idade;
        }

        descrever(){
            console.log(`Meu nome é ${this.nome} e minha idade é ${this.idade}`);
        }
    }

    const artur = new Pessoa('Artur', 20);
    const caio = new Pessoa('Caio', 24);

    console.log(artur);
    console.log(caio);

Exercício 1 

    Crie uma classe para representar carros. Os carros possuem uma marca, uma cor e um gasto médio de combustível por KM rodado.
    Crie um método ou função que dado a quantidade de quilômetros e o preço do combustível nos dê o valor gasto
    em reais para realizar este percurso.


    class Carros{
        marca;
        cor;
        gastoMedio;

        constructor(marca,cor,gastoMedio)
        {
            this.marca = marca;
            this.cor = cor;
            this.gastoMedio = gastoMedio;
        }
    }

    function calculo(distancia, preco,c1)
    {
        const LitrosConsumidos = distancia/ c1.gastoMedio;

        const valorgasto = LitrosConsumidos*preco;

        return valorgasto;
    }

    function main(){
        const distancia = 85.90;
        const preco = 6.28;
        const c1 = new Carros('Toyota', 'preto', 12);

        const valorgasto = calculo(distancia, preco, c1);

        console.log('O valor gasto é: R$'+valorgasto.toFixed(2));
    } 

    main();

Exercício 2

    Para cada pessoa teremos os atributos nome, peso e altura.
    As pessoas devem ter a capacidade de dizer o valor do seu IMC (IMC = peso / (altura*altura));
    Instancie uma pessoa chamada José que tenha 70kg de peso e 1,75 de altura e peça ao José dizer
    o valor do seu IMC;

*/

    class Pessoa{
        nome;
        peso;
        altura;

        constructor(nome, peso, altura)
        {
            this.nome = nome;
            this.peso = peso;
            this.altura = altura;
        }

        calcularIMC(){
            return this.peso / (Math.pow(this.altura,2));
        }
    }

    function classificarIMC(IMC)
    {

        if(IMC<18.5)
        {
            console.log('Abaixo do peso');
        }
        else if(IMC>=18.5 && IMC<25)
        {
            console.log('Peso Normal');
        }
        else if(IMC>=25 && IMC<30)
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
    }

    function main()
    {
        const p1 = new Pessoa('José', 70, 1.75);

        const IMC = p1.calcularIMC();
        console.log('O meu IMC é: '+IMC.toFixed(2));
        classificarIMC(IMC);
    }

    main();