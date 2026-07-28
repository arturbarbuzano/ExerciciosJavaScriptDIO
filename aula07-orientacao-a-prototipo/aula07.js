/* Orientação a Protótipo é basicamente aonde o objeto está
se baseando, utilizando conceitos de herança e polimorfismo

Exemplo de Herança

    const pessoa = {
        genero: 'masculino'
    }

    const = {
        nome: 'renan',
        idade: 30,
        __proto__: pessoa --> __proto__ é uma propriedade que herda atributo 
        de outro objeto
    }

    console.log(renan.genero)



Funções Construtoras são moldes para criar objetos. Elas usam a 
palavra-chave this para definir propriedades e exigem o operador 
new para gerar novas instâncias

    function Pessoa(nome, idade) {
        this.nome = nome
        this.idade = idade
    }

    Pessoa.prototype.falar = function () { --> uma outra forma de fazer um método
        console.log(`Meu nome é: ${this.nome}`)
    }

    Essa forma de código é a mesma coisa que a seguinte:

    class Pessoa {
        constructor(nome, idade) {
            this.nome = nome;
            this.idade = idade;
        }

        falar() {
            console.log(`Meu nome é: ${this.nome}`);
        }
    }

    const Artur = new Pessoa('Artur', 20); // ou
    console.log(new Pessoa('Artur', 20)); // ou

Sobrescrita

    const pessoa = {
        idade: 18
    }

    const renan = {
        nome: 'renan',
        idade: 30,
        __proto__: pessoa
    }
    
    console.log(renan.idade)

    // A sobrescrita funciona com base na cadeia do protótipo
    // ou seja, nesse exemplo a idade que apareceria no console
    // é 30 porque se ele já encontra no objeto ele já retorna,
    // se não ele vai para o protótipo
*/