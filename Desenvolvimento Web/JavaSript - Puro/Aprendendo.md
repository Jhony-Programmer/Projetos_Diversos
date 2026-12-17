O que são eventos:
    São mudanças na página - Click, on change


- Toda vez que eu quiser pegal alguma variável no html pelo Js, preciso refenciá-la usando o 'document'
    ex: var exemplo = document

- Buscando e selecionando elementos:
    document
        .getElmentsById(retorna elemento)
        .getElmentsByClassName(retorna HTMLCollection)
        .getElmentsByTagName(retorna HTMLCollection)
        .querySelector(retorna elemento)
        .querySelectorAll(retorna Lista de nós)

- Manipulando conteúdo
        .textContent = Mostrar o texto
        .innetText = Alterar o texto
        .innerHTML = Altera o conteúdo de uma tag html
        .value(inputs)

- Criando conteúdo
    document
        .createElement(<"h1">);

- Criando um filho:
    document
        .appendChild();