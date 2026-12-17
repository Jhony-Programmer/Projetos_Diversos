    var array = [];
function obterDado(){
    let conteudo = document.getElementById("texto");   
    array.push(conteudo.value);

    conteudo.value = "";
}

setTimeout(() => {
  mostrarDado();
}, 2000);

function mostrarDado(){
    for(let i = 0; i < array.length; i++){
        console.log(array[i])
    }
}