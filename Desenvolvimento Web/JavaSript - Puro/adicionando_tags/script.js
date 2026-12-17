
function trocarCor(){
    document.body.style.backgroundColor = "blue"
}

function RedefinirCor(){
    document.body.style.backgroundColor = "white"
}

let p_elemento = document.createElement("p")

p_elemento.textContent = "teste adcionando conteúdo tag p"
document.body.appendChild(p_elemento)

// -------------------------------------------------------
let array = ['João','Felipe','Pacheco','Ferreira']
array.push('Linda Flor')
let excluido = array.pop()

console.log(excluido)


// -------------------------------------------------------
function trocarNome(){
        let paragrafos = document.querySelectorAll("p").length
        let inserir = ['João','Felipe','Pacheco']

    for (let i = 0; i < paragrafos.length; i++) {
        if (inserir[i]) {
            paragrafos[i].innerHTML = inserir[i];
        }
    }
}