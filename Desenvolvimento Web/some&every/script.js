const lista = [
  { nome: 'Mariana Costa', idade: 27, email: "mariana.costa@example.com" },
  { nome: 'Pedro Henrique', idade: 34, email: "pedro.henrique@example.com" },
  { nome: 'Ana Beatriz', idade: 19, email: "anabeatriz@example.com" },
  { nome: 'Lucas Ferreira', idade: 42, email: "lucas.ferreira@example.com" },
  { nome: 'Camila Nogueira', idade: 23, email: "camila.nogueira@example.com" },
  { nome: 'Rafael Monteiro', idade: 51, email: "rafa.monteiro@example.com" },
  { nome: 'Larissa Souza', idade: 30, email: "larissa.souza@example.com" },
  { nome: 'Gustavo Almeida', idade: 65, email: "gustavo.almeida@example.com" }

]

const some = lista.some(function(nome) {return "Mariana Costa" }) 
const every = lista.every((email) => "@example.com")

console.log(some, every)