# Aula 01 — Mergulhando no Gemini, a IA do Google

Primeiro contato com o **Gemini** (o chat da Google) e uma passada rápida pelo **Google AI Studio**. A aula é quase toda de prompts, e o código que aparece é o que o próprio Gemini gera.

## Prompts usados na aula

**Análise de sentimento em JSON**

> Tenho 5 avaliações de hotéis. Quero que você analise o sentimento de cada uma delas, e dê uma nota de 1 a 5, sendo que a nota 5 é o sentimento mais positivo e 1 é o sentimento mais negativo. Gere o seu resultado em formato JSON, contendo a avaliação, o nome do hotel e a nota.

**Ideias de conteúdo**

> Eu quero cinco ideias interessantes pra vídeos curtos que serão postados no Instagram Stories sobre programação Front-end.

**Tabela e SQL**

Depois de pedir uma tabela com países, continentes e capitais:

> Com base na tabela criada, gere uma query SQL que irá retornar a capital dos países da Ásia.

**Site da agência de viagens**

> Crie o código HTML, CSS e JavaScript para uma agência de viagens especializada em brasileiros que viajam para o Japão. Dê destaque para tópicos relacionados a samurais, ninjas e tecnologia. Crie os códigos em arquivos separados.

O Gemini respondeu só com o HTML, então veio o segundo prompt:

> Você não gerou o CSS nem o JavaScript!

## Samurai Tours

📁 Pasta: [`samurai-tours/`](samurai-tours/)

É o site que o Gemini gerou, testado na aula pelo [CodePen](https://codepen.io/pen/).

| Arquivo | O que tem |
|---|---|
| `index.html` | Cabeçalho com menu e as seções Destaques, Pacotes, Sobre e Contato |
| `style.css` | Cabeçalho escuro, menu em linha, destaques em `flex` e pacotes em cartões |
| `script.js` | Exemplo de modal de contato |

Para ver, abra o `index.html` no navegador.

Algumas coisas ficaram do jeito que o Gemini gerou:

- As imagens (`samurai.jpg`, `ninja.jpg` e `tokyo.jpg`) não existem, então só aparece o texto alternativo.
- O terceiro destaque usa `<p>` no título, e não `<h3>`.
- O `script.js` procura um botão e um modal (`#contatoModal`) que não existem no HTML, então ele dá erro no console. O CodePen da aula também mostrou esse erro.

O Gemini cortou o HTML no meio da seção de contato. Fechei as tags e completei o fim de um parágrafo da seção "Sobre", que ficou fora da tela.
