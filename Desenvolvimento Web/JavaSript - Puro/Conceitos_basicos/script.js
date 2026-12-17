function array(){
    var lista = ["maçã", "banana", "laranja", "uva"];

    console.log(lista.indexOf('uva'))
    console.log(lista.join(' - '))

    lista.pop()
    lista.shift()

    console.log('Funções implementadas: POP - remove no final | SHIFT - remove no início')

    lista.push('João')

    console.log('Funções implementadas: PUSH - adiciona no final |')
}

// -----------------------------------------------------------------------------------------------------

function lacos(){

    var lista_nome = ['Água', 'Côco', 'Coqueiro', 'Árvore', 'Praia', 'Saúde', 'Natureza', 'Férias']

    var x = 0

    console.log(lista_nome.length)

    while(x != (lista_nome.length)){
        console.log(lista_nome[x])
        x++
    }

    for(let z = 0; z != lista_nome.length; z++){
        console.log(lista_nome[z])
}

}

// -------------------------------------------------------------------------------------------------------

var x = 3

switch(x){
    case 1: 
        alert('Tudo errado!')
    case 2:
        alert('Tudo errado!')
    case 3:
        alert('Tudo certo!')
    default:
        alert('OPS!!!')
}