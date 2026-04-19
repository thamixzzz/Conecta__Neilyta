
lucide.createIcons();

const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (name && email && password) {
        alert("Conta criada com sucesso!");
        window.location.href = "Home.html";
    }
});

// MODAIS AQUI
function abrirModal() {
    document.getElementById('modal-conheca').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal-conheca').style.display = 'none';
}

function abrirModalSuporte() {
    document.getElementById('modal-suporte').style.display = 'flex';
}

function fecharModalSuporte() {
    document.getElementById('modal-suporte').style.display = 'none';
}

// LOGIN
function abrirModalLogin() {
    document.getElementById('modal-login').style.display = 'flex';
}

function fecharModalLogin() {
    document.getElementById('modal-login').style.display = 'none';
}

// FORMULÁRIO DE LOGIN
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (email && password) {
        window.location.href = "Home.html";
    }
});