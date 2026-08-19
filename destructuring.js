//Destructuring de Objetos
const pessoa = { nome: "Ana", idade: 25 };
const { nome, idade } = pessoa;

console.log(nome);  
console.log(idade);



//Destructuring de Arrays
const numeros = [10, 20, 30];
const [primeiro, segundo, terceiro] = numeros;

console.log(primeiro);
console.log(segundo);
console.log(terceiro);