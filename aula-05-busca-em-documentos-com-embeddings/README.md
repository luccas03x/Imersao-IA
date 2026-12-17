# Aula 05 — Criando um sistema para busca em documentos usando embeddings e a Gemini API

Um buscador que acha, entre trechos do manual de um carro fictício (o *Googlecar*), o que responde a uma pergunta. Depois o Gemini reescreve a resposta de um jeito mais descontraído.

📓 Notebook: [`aula_05.ipynb`](aula_05.ipynb)

## Como funciona

1. **Embeddings:** cada documento vira um vetor de números com o modelo `embedding-001`, usando `task_type="RETRIEVAL_DOCUMENT"`. Textos com sentido parecido ficam com vetores parecidos.
2. **Base de documentos:** três trechos do manual (controle climático, tela sensível ao toque e troca de marchas) num `DataFrame` do pandas, com uma coluna `Embeddings`.
3. **Busca:** a pergunta também vira embedding (`task_type="RETRIEVAL_QUERY"`). O `np.dot` calcula o produto escalar dela com cada documento, e o `np.argmax` pega o mais parecido.
4. **Resposta:** o trecho encontrado vai para o `gemini-1.0-pro` com o pedido para reescrever de forma mais descontraída, sem inventar nada. Com `temperature` em 0 a resposta fica mais fiel ao texto.

Exemplo da aula:

```
consulta = "Como faço para trocar marchas em um carro do Google?"
→ Seu Googlecar tem uma transmissão automática. Para trocar as marchas, basta mover a alavanca de câmbio...
```

## Sobre os documentos

Os textos do *Googlecar* vêm do tutorial de busca em documentos da documentação da Gemini API, traduzidos para o português na aula. Os textos são longos e só o começo de cada um aparece na tela, então completei o resto com a tradução do tutorial original.

O começo do notebook também usa o [Embeddings Quickstart](https://github.com/google-gemini/cookbook) do Google como referência.
