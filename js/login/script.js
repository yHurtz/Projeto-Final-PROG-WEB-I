
const formLogin = document.getElementById("formLogin");

formLogin.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("password").value;

    const mensagem = document.getElementById("message");

    // Validar campos vazios
    if (!email || !senha) {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    // Validar email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexEmail.test(email)) {
        mensagem.textContent = "Digite um email válido!";
        return;
    }

    // Validar senha
    if (senha.length < 8) {
        mensagem.textContent = "A senha deve ter pelo menos 8 caracteres!";
        return;
    }

    // Verificação dos dados cadastrados
    const usuarios = JSON.parse(localStorage.getItem("usuarios"));

    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.email === email && usuario.senha === senha
    );

    if (!usuarioEncontrado) {
        mensagem.textContent = "E-mail ou senha incorretos";
    }

    window.location.href = "painel.html";



});
