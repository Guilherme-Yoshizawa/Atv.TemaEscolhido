document.getElementById('confirmar').addEventListener('click', function() {
    const temaInput = document.getElementById('tema');
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = '';
    resultadoDiv.className = '';
    const valor = temaInput.value.trim();
    if (valor === '') {
        resultadoDiv.innerHTML = 'Por favor, digite um número de 1 a 6.';
        resultadoDiv.classList.add('error');
        return;
    }
    const numero = parseInt(valor);
    if (isNaN(numero) || numero < 1 || numero > 6) {
        resultadoDiv.innerHTML = 'Opção inválida. Digite um número de 1 a 6.';
        resultadoDiv.classList.add('error');
        return;
    }
    let mensagem = '';
    switch (numero) {
        case 1:
            mensagem = 'Você selecionou Desenvolvimento Web. Explore e desenvolva suas habilidades nessa área fascinante!';
            break;
        case 2:
            mensagem = 'Você selecionou Aplicativos Móveis. Explore e desenvolva suas habilidades nessa área inovadora!';
            break;
        case 3:
            mensagem = 'Você selecionou Inteligência Artificial. Explore e desenvolva suas habilidades nessa área revolucionária!';
            break;
        case 4:
            mensagem = 'Você selecionou Segurança da Informação. Explore e desenvolva suas habilidades nessa área essencial!';
            break;
        case 5:
            mensagem = 'Você selecionou Banco de Dados. Explore e desenvolva suas habilidades nessa área fundamental!';
            break;
        case 6:
            mensagem = 'Você selecionou Desenvolvimento de Jogos. Explore e desenvolva suas habilidades nessa área divertida!';
            break;
    }
    resultadoDiv.innerHTML = mensagem;
    resultadoDiv.classList.add('success');
});