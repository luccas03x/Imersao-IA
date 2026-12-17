<h1 align="center">Imersão IA</h1>

<p align="center">
  Do chat do Gemini à Gemini API: engenharia de prompt, parâmetros do Google AI Studio, chatbot e busca em documentos com embeddings.
</p>

## 📌 Sobre

Fiz esses projetos acompanhando as aulas da **Imersão IA (2ª edição)**, da **Alura** com o **Google**. A imersão começa no chat do Gemini, passa pelo Google AI Studio e termina no Google Colab, usando a Gemini API com Python.

| Aula | Tema | O que tem na pasta |
|---|---|---|
| 1 | [**Mergulhando no Gemini, a IA do Google**](aula-01-mergulhando-no-gemini/) | Prompts da aula e o site *Samurai Tours* que o Gemini gerou em HTML, CSS e JavaScript |
| 2 | [**Melhores técnicas em Engenharia de Prompt**](aula-02-engenharia-de-prompt/) | Técnicas de prompt, função de Fibonacci em TypeScript e notebook com a conversa pela API |
| 3 | [**Explorando os parâmetros do Google AI Studio**](aula-03-parametros-do-google-ai-studio/) | Tabela dos parâmetros e notebook do *Marketing description writer* com a Gemini API |
| 4 | [**Criando seu próprio chatbot com a Gemini API no Google Colab**](aula-04-chatbot-com-a-gemini-api/) | Notebook de um chatbot com histórico de conversa |
| 5 | [**Criando um sistema para busca em documentos usando embeddings e a Gemini API**](aula-05-busca-em-documentos-com-embeddings/) | Notebook que busca o trecho certo de um manual com embeddings e reescreve com o Gemini |

## 📂 Onde está o código

```
aula-01-mergulhando-no-gemini/
└── samurai-tours/          index.html, style.css, script.js
aula-02-engenharia-de-prompt/
├── fibonacci.ts
└── aula_02.ipynb
aula-03-parametros-do-google-ai-studio/
└── aula_03.ipynb
aula-04-chatbot-com-a-gemini-api/
└── aula_04.ipynb
aula-05-busca-em-documentos-com-embeddings/
└── aula_05.ipynb
```

## ▶️ Como executar

Os notebooks foram feitos no **Google Colab**:

1. Abra o notebook da aula aqui no GitHub e clique no botão **Open in Colab** que fica no topo dele.
2. Crie uma chave em **Get API key** no [Google AI Studio](https://aistudio.google.com/).
3. Nas aulas 2 e 3, coloque a chave no lugar de `YOUR_API_KEY`. Nas aulas 4 e 5, salve no **Secrets** do Colab (ícone de chave na barra lateral) com o nome `GOOGLE_API_KEY`.
4. Execute as células em ordem.

> O código está como nas aulas, gravadas em abril de 2024. Desde então o Google pode ter desativado modelos como o `gemini-1.0-pro` e o `embedding-001`. Se der erro de modelo, troque pelo nome de um modelo atual que a célula de `list_models()` mostrar.

O site da aula 1 abre direto no navegador, pelo `index.html`.

## 🛠️ Tecnologias

- Gemini
- Google AI Studio
- Gemini API (`google-generativeai`)
- Google Colab
- Python
- pandas
- NumPy
- HTML, CSS e JavaScript
- TypeScript

## 🧠 O que eu aprendi

- Usar o **Gemini** para resumir, classificar, gerar tabelas, consultas SQL e código
- Escrever prompts com **persona**, **zero-shot**, **few-shot**, **chain of thought** e **self-consistency**
- Ajustar **temperature**, **top-k**, **top-p**, tamanho da resposta e **configurações de segurança**
- Mandar **imagens, áudio, vídeo e PDF** para o modelo
- Levar um prompt do AI Studio para o código com o botão **Get code**
- Criar e proteger uma **chave de API** com o Secrets do Colab
- Montar um **chatbot** que lembra do histórico da conversa
- Transformar textos em **embeddings** e buscar o documento mais parecido com **produto escalar**
- Juntar busca e geração de texto para responder com base em documentos (a ideia por trás do **RAG**)

## 🙏 Créditos

Esse é um projeto de estudo feito acompanhando as aulas da **Imersão IA**, da [**Alura**](https://www.alura.com.br/) em parceria com o [**Google**](https://ai.google.dev/). Os prompts e o código vieram do material das aulas, e parte do código foi gerada pelo próprio Gemini durante as aulas.
