const botao = document.getElementById('btn-revelar');
const segredo = document.getElementById('conteudo-secreto');
const jardim = document.getElementById('jardim-animado');

botao.addEventListener('click', () => {
    // 1. Esconde o botão e mostra a mensagem
    botao.style.display = 'none';
    segredo.classList.add('revelado');

    // 2. Inicia a chuva de flores e corações
    setInterval(criarChuva, 200);
});

function criarChuva() {
    const elemento = document.createElement('div');
    elemento.classList.add('elemento-chuva');
    
    // Símbolos românticos aleatórios
    const simbolos = ['❤️', '🌸', '✨', '🌹', '💖', '🌷'];
    elemento.innerText = simbolos[Math.floor(Math.random() * simbolos.length)];
    
    // Posição e velocidade aleatória
    elemento.style.left = Math.random() * 100 + 'vw';
    elemento.style.fontSize = Math.random() * 20 + 10 + 'px';
    elemento.style.animationDuration = Math.random() * 3 + 2 + 's';
    
    jardim.appendChild(elemento);

    // Limpa o HTML para não travar
    setTimeout(() => { elemento.remove(); }, 4000);
}