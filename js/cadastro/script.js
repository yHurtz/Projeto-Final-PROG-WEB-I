const formCadastro = document.getElementById("formCadastro");

const nome = document.getElementById("name");
const email = document.getElementById("email");
const senha = document.getElementById("password");

const mensagem = document.getElementById("message");


formCadastro.addEventListener("submit", function (e) {



    e.preventDefault();



    const nomeValue = nome.value.trim();
    const emailValue = email.value.trim();
    const senhaValue = senha.value;


    if (!nomeValue || !emailValue || !senhaValue) {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }


    if (nomeValue.lenght < 3) {
        mensagem.textContent = "O nome precisa ter pelo menos 3 caracteres!";
        return;
    }


    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexEmail.test(emailValue)) {
        mensagem.textContent = "Digite um e-mail válido!";
        return;
    }


    if (senhaValue.length < 8) {
        mensagem.textContent = "A senha precisa ter pelo menos 8 caracteres!";
        return;
    }

    mensagem.textContent = "Validações realizadas com sucesso!";


});