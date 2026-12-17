// async function api(url){
//     let response = await fetch(url);

//     if(response.status != 200){
//         throw new Error(`Erro HTTP: ${response.status}`);
//     }

//     return await response.json();

// }

// async function executar() {
//     let url = 'https://jsonplaceholder.typicode.com/todos/1';
//     const Promisse = await api(url);
    
//     const info = {
//         id: Promisse.id,
//         nome: Promisse.title,
//         completo: Promisse.completed
        
//     }
//     return info;
// }

// executar().then(resultado => {
//     document.getElementsByTagName("p")[1].textContent =  `${resultado.nome} - ${resultado.completo ? "completo" : "pendente"}`;
// });


// TODA FUNÇÃO ASSINCRONA DEVOLVE UMA PROMISSE; Cada .then() recebe o valor resolvido da Promise anterior, e o que você retorna dentro dele vira a entrada do próximo. Isso se chama encadeamento (chaining). O .catch() no final pega erro de qualquer etapa acima.

async function api(){
    let response = await fetch("https://reqres.in/api/users?page=2")
    
    if(response.ok){
        return response.json()
    }
    else{
        return response.status
    }
}

api()
    .then(dado => {
        const usuario = dado.data[0]          // primeiro usuário da lista
        return {                               // <- return!
            id: usuario.id,
            nome: usuario.first_name,
            email: usuario.email
        }
    })
    .then(lista => {
        const tag = document.getElementsByTagName("p")[1]
        tag.textContent = `ID: ${lista.id} - Nome: ${lista.nome} - Email: ${lista.email}`
    })