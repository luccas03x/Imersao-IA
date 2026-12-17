# Aula 03 — Explorando os parâmetros do Google AI Studio

Tour pelo **Google AI Studio**: tipos de prompt, entradas multimodais, os parâmetros que controlam a resposta e, no fim, a passagem do AI Studio para o código com a **Gemini API**.

## Parâmetros

| Parâmetro | O que controla |
|---|---|
| **Model** | Qual Gemini responde (na aula, Gemini 1.0 Pro Vision e Gemini 1.5 Pro) |
| **Temperature** | Quanto a resposta varia. Mais baixo é mais previsível, mais alto é mais criativo |
| **Top-K** | Quantos dos próximos tokens mais prováveis entram no sorteio |
| **Top-P** | Corta o sorteio pela probabilidade acumulada dos tokens |
| **Max output tokens** | Tamanho máximo da resposta |
| **Stop sequence** | Texto que faz o modelo parar de gerar |
| **Safety settings** | Quanto bloquear em assédio, discurso de ódio, conteúdo sexual e conteúdo perigoso |

## O que foi testado

- **Prompts estruturados** da galeria, como o *Marketing description writer* (imagem do produto + público-alvo → descrição de marketing).
- **Imagens**: escrever um post de blog a partir da foto de um prato e listar os itens de uma foto.
- **Áudio**: transcrição de um arquivo de áudio.
- **Vídeo**: perguntas sobre um vlog de viagem a Kyoto.
- **PDF**: perguntas sobre um guia de Kyoto e Nara.

## Código

📓 Notebook: [`aula_03.ipynb`](aula_03.ipynb)

É o código do botão **Get code** do *Marketing description writer*, levado para o Google Colab. Ele configura a chave, os parâmetros e as regras de segurança, sobe as imagens com `genai.upload_file` e manda o prompt com dois exemplos (few-shot) para o modelo escrever a terceira descrição.

Na aula o código foi rodado sem trocar os caminhos `<path>/image0.jpeg` e deu `FileNotFoundError`. O notebook explica o que trocar para ele funcionar. Arrumar isso era o desafio da aula.

> Na gravação a chave da API aparece na tela. No notebook ela foi trocada por `YOUR_API_KEY`.
