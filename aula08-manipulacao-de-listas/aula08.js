// First Class Functions é tratada como um dado comum. Você pode guardar a função em uma variável, colocar em uma lista ou passar para outro lugar.
/*
    const dizOi = function(nome) {
    return "Olá, " + nome;
    };
    const minhaVariavel = dizOi;
    console.log(minhaVariavel("Maria")); // Saída: Olá, Maria

// Higher-Order Functions recebem outra função como parâmetro ou devolve uma função como resultado. Ela só existe porque a linguagem tem o recurso de primeira classe.

    function falarNome(){
        console.log('Meu nome é Artur');
    }
    
    
    function falarNomeCompleto(){
        console.log('Silva Jr');
    }

    falarNomeCompleto(falarNome);

// Function Declaration é carregada para o topo do escopo antes de o código rodar (hoisting). Você pode chamar a função antes da linha onde ela foi escrita no código.

    let a = 10;
    let b = 5;

    function somar(a, b) {
        return a + b;
    }

    somar(a,b);

// Function Expression é criada como parte de uma expressão, geralmente sendo atribuída a uma variável (const, let ou var). 
// O nome da função pode ser omitido (função anônima).


    let a = 10;
    let b = 5;

    const somarOutra = function(a, b) {
        return a + b;
    }

    console.log(somarOutra(a,b));

// Arrow-Function: Usa uma sintaxe curta com a seta => (atribuída a uma variável ou constante) e possui retorno implícito se não usar chaves {}.
// Não tem um this próprio; ela herda o this do escopo pai onde foi criada.

Exemplo de diferença entre arrow function e declaração padrão:


function funcao1(){
    console.log(this);
}

const funcao2 = () => {
    console.log(this)    
}

const artur = {
    nome: 'Artur',
    funcao1,
    funcao2
}

artur.funcao1();
artur.funcao2();

    
// Closure: é a capacidade de uma função interna se lembrar e acessar as variáveis de sua função externa, mesmo depois que a função de fora já terminou de rodar

function soma(x) {
    return function (y){
        return x + y;
    }
}

console.log(soma(10)(20));

const somaParcial = soma(10)

console.log(somaParcial(20));
console.log(somaParcial(30))
console.log(somaParcial(40))

// A função é um objeto, ou seja, ela possui métodos e esses
// métodos podem ser utilizados para invocá-la como o call e o apply

const pessoa = {
    nome: 'Artur',
    idade: 20
}

function gritar(prefixo) {
    console.log(prefixo, this.nome)
}


gritar('Olá'); // --> não funciona porque não está no contexto do objeto pessoa

gritar.call(pessoa, 'Olá');

gritar.apply(pessoa, ['Olá'] );

// ForEach: método que traz uma forma reduzida para percorrer uma lista

const lista = [1, 2, 3, 4, 5];

lista.forEach((value) => {
  console.log(value);
});

// Filter: método que cria uma nova lista contendo apenas os elementos que passam em uma condição específica

const numeros = [5, 12, 8, 130, 44];

const grandes = numeros.filter(function(numero) {
  return numero >= 10;
});

// Map: método que serve para percorrer uma lista, aplicar uma regra em cada item e devolver uma lista nova do 
// mesmo tamanho, sem alterar a lista original.

const numeros = [1, 2, 3];
const dobro = numeros.map(n => n * 2); 
// Resultado: [2, 4, 6]

// Reduce: método usado para percorrer uma lista de itens e transformá-la em um único valor final.

const numeros = [10, 20, 30, 40];

const somaTotal = numeros.reduce((acumulador, atual) => {
  return acumulador + atual;
}, 0); // O zero (0) é o valor inicial do acumulador

console.log(somaTotal); // Resultado: 100

// Join: método que serve para juntar todos os itens de uma lista (array) em um único texto (string).

const frutas = ["maçã", "banana", "laranja"];
const resultado = frutas.join(", "); 
console.log(resultado); 
// Saída: "maçã, banana, laranja"
*/

const lista = [{nome: 'Artur'}, {nome: 'Larissa'}, {nome: 'Felipe'}, {nome: 'Ana'}]

const elementosEmHtml = lista
    .filter((e) => e.nome.startsWith('A'))
    .map(e => `<li>${e.nome}</li>`)
    .join('')

console.log(elementosEmHtml);