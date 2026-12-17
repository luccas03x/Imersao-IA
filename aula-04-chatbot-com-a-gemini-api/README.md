# Aula 04 — Criando seu próprio chatbot com a Gemini API no Google Colab

Primeira aula com código de verdade: um chatbot no **Google Colab** usando a **Gemini API**.

📓 Notebook: [`aula_04.ipynb`](aula_04.ipynb)

## O que o notebook faz

1. Instala o SDK (`google-generativeai`) e configura a chave da API.
2. Lista os modelos que geram texto com `genai.list_models()`.
3. Define os parâmetros (`candidate_count` e `temperature`) e as regras de segurança.
4. Cria o modelo `gemini-1.0-pro` e faz uma pergunta simples com `generate_content`.
5. Abre um chat com `start_chat(history=[])` e conversa num laço `while` até você digitar `fim`.
6. Mostra o histórico da conversa formatado em Markdown.

Na aula, o chat lembrou do contexto de uma pergunta para a outra:

```
Esperando prompt: Qual é a capital do Japão?
Resposta:  Tóquio

Esperando prompt: Qual é a comida típica desse país?
Resposta:  Sushi

Esperando prompt: O meu primo nasceu nessa cidade. Qual é a nacionalidade dele?
Resposta:  Japonesa
```

## Guardando a chave com segurança

No fim da aula aparece um jeito melhor de guardar a chave: o **Secrets** do Colab (ícone de chave na barra lateral). O notebook já usa esse jeito:

```python
from google.colab import userdata
GOOGLE_API_KEY = userdata.get("GOOGLE_API_KEY")
```

Assim a chave não fica escrita no código e não vai para o GitHub junto com o notebook.

## Extra: salvando no GitHub

A aula também mostra como mandar o notebook do Colab para um repositório em **Arquivo > Salvar uma cópia no GitHub**, com a opção de incluir o botão "Open in Colab".
