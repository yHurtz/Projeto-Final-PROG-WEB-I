
const texto = document.getElementById("texto-digitado");

const frases = [
    "Aprenda programação.",
    "Desenvolva seus projetos.",
    "Domine novas tecnologias.",
    "Aprenda novas linguagens."
];

let indiceFrase = 0;
let indiceLetra = 0;
let apagando = false;

function escrever() {

    const fraseAtual = frases[indiceFrase];

    if (!apagando) {

        texto.textContent = fraseAtual.substring(0, indiceLetra + 1);

        indiceLetra++;

        if (indiceLetra === fraseAtual.length) {
            apagando = true;
            setTimeout(escrever, 1500);
            return;
        }

    } else {

        texto.textContent = fraseAtual.substring(0, indiceLetra - 1);

        indiceLetra--;

        if (indiceLetra === 0) {
            apagando = false;

            indiceFrase++;

            if (indiceFrase >= frases.length) {
                indiceFrase = 0;
            }
        }

    }

    setTimeout(escrever, apagando ? 50 : 100);
}

escrever();
