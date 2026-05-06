// Seleciona os elementos
const inputNumeros = document.getElementById('input-1');
const inputDe = document.getElementById('input-2');
const inputAte = document.getElementById('input-3');
const telaResultado = document.getElementById('tela-resultado');
const numerosContainer = document.getElementById('numeros-sorteados');
const contadorResultado = document.getElementById('contador-resultado');

let contadorSorteio = 1;

inputNumeros.addEventListener('input', () => {
    inputNumeros.value = inputNumeros.value.replace(/\D+/g, '');
})

inputDe.addEventListener('input', () => {
    inputDe.value = inputDe.value.replace(/\D+/g, '');
})

inputAte.addEventListener('input', () => {
    inputAte.value = inputAte.value.replace(/\D+/g, '');
})

function verificarNumeros() {
    if (Number(inputDe.value) < Number(inputAte.value)) {
        return true;
    } else {
        alert('O número "De" deve ser menor que o número "Até".');
    }
}

function sortear() {
    const quantidade = Number(inputNumeros.value);
    const min = Number(inputDe.value);
    const max = Number(inputAte.value);
    const naoRepetir = document.getElementById('checkbox').checked;

    const resultados = [];

    while (resultados.length < quantidade) {
        const numero = Math.floor(Math.random() * (max - min + 1)) + min;

        if (naoRepetir && resultados.includes(numero)) {
            continue;
        }

        resultados.push(numero)
    }

    return resultados;
}

document.getElementById('sortear').addEventListener('click', () => {
    if (!inputNumeros.value || !inputDe.value || !inputAte.value) {
        alert('Por favor, preencha todos os campos.');
        return;
    }

    if (!verificarNumeros()) {
        return;
    }

    const numerosSorteados = sortear();

    numerosContainer.innerHTML = '';
    numerosSorteados.forEach(n => {
        const span = document.createElement('span');
        span.classList.add('numero-item');
        span.innerText = n;
        numerosContainer.appendChild(span);
    });

    contadorResultado.innerText = `${contadorSorteio}º Resultado`;

    telaResultado.style.display = 'flex';
})

document.getElementById('sortear-novamente').addEventListener('click', () => {
    contadorSorteio++;
    
    const numeros = sortear();

    numerosContainer.innerHTML = '';
    numeros.forEach(n => {
        const span = document.createElement('span');
        span.classList.add('numero-item');
        span.innerText = n;
        numerosContainer.appendChild(span);
    });

    contadorResultado.innerText = `${contadorSorteio}º Resultado`;
});

document.getElementById('voltar').addEventListener('click', () => {
    contadorSorteio = 1;
    telaResultado.style.display = 'none';
});