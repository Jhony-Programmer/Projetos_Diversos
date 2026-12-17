# Desenvolvimento Web

Coleção de exercícios e miniprojetos de estudo em desenvolvimento web: HTML, CSS, JavaScript puro, consumo de APIs, Tailwind e um banco SQLite para uso com FlutterFlow. Cada pasta é independente e pode ser aberta direto no navegador (ou com a extensão Live Server do VS Code).

## Projetos

| Projeto | O que é | Tecnologias | Status |
|---|---|---|---|
| [Consumindo uma API - Js](./Consumindo%20uma%20API%20-%20Js) | Estudo de `fetch`, `async/await` e Promises | HTML, CSS, JS | Em andamento |
| [FlutterFlow + DB](./FlutterFlow%20%2B%20DB) | Banco SQLite de usuários para consulta | SQLite | Base pronta |
| [formulário](./formulário) | Formulário de inscrição + página de inscritos | HTML, CSS, JS | Em andamento |
| [JavaSript - Puro](./JavaSript%20-%20Puro) | Exercícios de JS e anotações de estudo | HTML, JS | Em andamento |
| [landing page - 2° Model](./landing%20page%20-%202°%20Model) | Landing page da marca fictícia AURUM | HTML, CSS | Concluído (layout) |
| [Lista_usuario](./Lista_usuario) | Card de usuário preenchido por uma API | HTML, CSS, JS | Funcional |
| [to_do - css](./to_do%20-%20css) | Layout de lista de tarefas em CSS puro | HTML, CSS | Só layout |
| [to_do - Tailwind](./to_do%20-%20Tailwind) | Mesmo layout de to-do com Tailwind | HTML, Tailwind (CDN) | Só layout |

---

## Consumindo uma API - Js
- **O que é:** estudo de requisições HTTP no navegador.
- **Tem:** função `async` com `fetch` que valida `response.ok`, encadeamento de `.then()` para transformar o JSON em um objeto `{ id, nome, email }`, e uma versão anterior (comentada) usando a API JSONPlaceholder.
- **Falta:** exibir o resultado na página (o `<main>` ainda está vazio).
- **Arquivos:** `index.html`, `script.js`, `style.css`

## FlutterFlow + DB
- **O que é:** banco de dados de apoio para um app feito no FlutterFlow.
- **Tem:** `Banco para Consulta.db` (SQLite) com a tabela `user` (`id` autoincrement, `usuario`, `senha`).
- **Como abrir:** DB Browser for SQLite, ou `sqlite3 "Banco para Consulta.db"`.

## formulário
- **O que é:** tela de inscrição com navegação para a lista de inscritos.
- **Tem:** campos de e-mail, senha, nome de perfil e categoria (select), captura dos valores via JS com `preventDefault`, limpeza dos campos após o envio e página `list_User.html` com layout próprio.
- **Falta:** a lista de inscritos ainda é estática; os dados só aparecem no `console.log` e não são salvos.
- **Arquivos:** `index.html`, `list_User.html`, `script.js`, `style.css`, `style_User.css`

## JavaSript - Puro
Exercícios para praticar JavaScript sem frameworks:
- **adicionando_tags:** troca de cor de fundo, criação de elementos com `createElement`/`appendChild` e operações em arrays.
- **Conceitos_basicos:** arrays (`indexOf`, `join`, `pop`, `shift`, `push`), laços `while` e `for`, e `switch`.
- **conversorDeMoedas:** converte um valor digitado usando uma taxa fixa (÷ 5).
- **randomizandoNomes:** guarda nomes digitados em um array e os exibe no console.
- **Aprendendo.md:** anotações sobre eventos, seleção de elementos do DOM e manipulação de conteúdo.

## landing page - 2° Model
- **O que é:** landing page da marca fictícia **AURUM — Spatial Design & 3D Lab**.
- **Tem:** cabeçalho com menu (Conceito, A Peça, Especificações, Contato), seção principal com título, texto e dois botões de chamada, fontes do Google Fonts (Plus Jakarta Sans e Syne) e imagens em `components/images`.
- **Arquivos:** `index.html`, `style.css`, `components/`

## Lista_usuario
- **O que é:** card "Empregados Disponíveis" alimentado por uma API.
- **Tem:** `fetch` em `reqres.in` (usuário de id 2), tratamento de erro quando a resposta não é OK e preenchimento de nome e e-mail no DOM.
- **Arquivos:** `index.html`, `script.js`, `style.css`, imagem de perfil

## to_do - css
- **O que é:** tela "Um passo de cada vez", com painel de progresso, busca e lista de tarefas.
- **Tem:** estrutura HTML, estilos em CSS puro e ícones de concluir e excluir em `assets/`.
- **Falta:** a lógica em JS (`script.js` está vazio).

## to_do - Tailwind
- **O que é:** a mesma tela do `to_do - css`, refeita com Tailwind via CDN.
- **Tem:** cabeçalho com card de progresso, seções e ícones, tudo estilizado com classes utilitárias.
- **Falta:** a lógica em JS (`script.js` só tem o início de uma função de API).

---

## Como rodar
Não há dependências para instalar. Abra o `index.html` de qualquer projeto no navegador. Os projetos que usam `fetch` funcionam melhor servidos por um servidor local (por exemplo, Live Server no VS Code).
