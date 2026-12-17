// JavaScript para adicionar funcionalidades à página (opcional)

// Exemplo: abrir modal com formulário de contato
const contatoButton = document.querySelector('#contato button');
const contatoModal = document.querySelector('#contatoModal');

contatoButton.addEventListener('click', () => {
    contatoModal.style.display = 'block';
});

// Fechar modal ao clicar fora ou na tecla Esc
const modalCloseButton = document.querySelector('#contatoModal .close');
const modalOverlay = document.querySelector('#contatoModal .overlay');

modalCloseButton.addEventListener('click', () => {
    contatoModal.style.display = 'none';
});

modalOverlay.addEventListener('click', () => {
    contatoModal.style.display = 'none';
});

// Para outros efeitos interativos, utilize JavaScript da mesma forma.
