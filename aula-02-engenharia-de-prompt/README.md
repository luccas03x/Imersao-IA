# Aula 02 — Melhores técnicas em Engenharia de Prompt

Técnicas para escrever prompts melhores, testadas no **Google AI Studio** com o **Gemini 1.5 Pro**.

## Técnicas

| Técnica | Ideia |
|---|---|
| **Persona** | Dizer ao modelo que papel ele deve assumir ("Aja como um agente de marketing...") |
| **Zero-shot** | Pedir a tarefa direto, sem exemplos |
| **Few-shot** | Mostrar alguns exemplos de entrada e saída antes do pedido |
| **Chain of Thought** | Pedir que o modelo raciocine passo a passo antes de responder |
| **Self-consistency** | Gerar várias respostas para o mesmo problema e ficar com a mais frequente |

Na aula aparecem os artigos de cada técnica no arXiv, como *Language Models are Few-Shot Learners* e *Chain-of-Thought Prompting Elicits Reasoning in Large Language Models*. Num dos exemplos de raciocínio, o resultado do Gemini foi conferido numa planilha do Google Sheets.

## Prompts usados na aula

**Persona**

> Aja como um agente de marketing. Crie uma campanha de viagem para o Japão focada em brasileiros que se interessam pela cultura de artes marciais e samurais. Liste os principais pontos turísticos que os viajantes irão visitar no Japão, que tenham relação com esses temas. Seja específico no dia a dia, com um itinerário de 5 dias.

**Código: do prompt vago para o específico**

Primeiro, um prompt genérico:

> Escreva um código que calcula a sequência de Fibonacci

O Gemini respondeu em Python. O prompt melhorado diz a linguagem, o objetivo e o que se espera dos comentários:

> Escreva uma função TypeScript para calcular com eficiência a sequência de Fibonacci. Crie comentários no código para explicar o que cada parte faz e por que foi escrita dessa forma.

E, na mesma conversa:

> Onde eu poderia rodar esse código para ver o resultado?

## Código

| Arquivo | O que tem |
|---|---|
| [`fibonacci.ts`](fibonacci.ts) | A função TypeScript que o Gemini gerou, com memorização e comentários |
| [`aula_02.ipynb`](aula_02.ipynb) | Código do botão **Get code**, que refaz a conversa pela Gemini API |

Para rodar o TypeScript, cole o arquivo no [TypeScript Playground](https://www.typescriptlang.org/play) ou use `npx tsc fibonacci.ts && node fibonacci.js`. A saída é `55`.
