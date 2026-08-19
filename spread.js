// Unir arrays
const frutas = ["maçã", "banana"];
const outrasFrutas = ["uva", "laranja"];
const listaCompleta = [...frutas, ...outrasFrutas];

console.log(listaCompleta);


// Copiar objetos
const usuario = { nome: "Ana", idade: 25 };
const usuarioAtualizado = { ...usuario, cidade: "São Paulo" };

console.log(usuarioAtualizado); 

// Passar elementos de um array como argumentos de uma função
const numeros = [10, 20, 30];
function somar(a, b, c) {
  return a + b + c;
}

console.log('O resultado da soma é:', somar(...numeros)); 