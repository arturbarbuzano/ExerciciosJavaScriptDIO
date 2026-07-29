// Promise é um objeto que representa o resultado de uma tarefa que 
// demora para terminar, como buscar dados na internet.

/*
const minhaPromessa = new Promise((resolve, reject) => {
  let deucerto = true;
  
  setTimeout(() => {
    if (deucerto) {
      resolve("Operação concluída com sucesso!");
    } else {
      reject("Algo deu errado.");
    }
  }, 2000);
});

minhaPromessa
  .then((resultado) => {
    console.log(resultado); // Roda se der certo
  })
  .catch((erro) => {
    console.log(erro); // Roda se der erro
  });


  // Async: colocado antes de uma função para indicar que ela é 
  // assíncrona e retorna uma promessa (Promise) de forma 
  // automática.
  
  // Await: usado apenas dentro de funções async para pausar a 
  // linha de código até que a promessa termine (seja resolvida 
  // ou rejeitada).

  // Versão do código anterior utilizando async e await

  async function executarOperacao() {
  try {
    console.log("Iniciando...");
    
    // O await espera os 2 segundos do setTimeout
    const resultado = await minhaPromessa; 
    
    console.log(resultado); // Executa se chamar o resolve()
  } catch (erro) {
    console.error(erro);    // Executa se chamar o reject()
  }
}

executarOperacao();

*/