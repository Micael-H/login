const USUARIO_CORRETO = "admin";
const SENHA_CORRETA = "1234";

function toggleSenha() {
  const input = document.getElementById("senha");
  input.type = input.type === "password" ? "text" : "password";
}

function limparErros() {
  document.getElementById("err-usuario").textContent = "";
  document.getElementById("err-senha").textContent = "";
  document.getElementById("usuario").classList.remove("invalid");
  document.getElementById("senha").classList.remove("invalid");
}

function verificarLogin() {
  limparErros();

  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value;
  const result = document.getElementById("result");

  let valido = true;

  if (usuario === "") {
    document.getElementById("err-usuario").textContent = "Campo obrigatório.";
    document.getElementById("usuario").classList.add("invalid");
    valido = false;
  }

  if (senha === "") {
    document.getElementById("err-senha").textContent = "Campo obrigatório.";
    document.getElementById("senha").classList.add("invalid");
    valido = false;
  }

  if (!valido) {
    result.style.display = "none";
    return;
  }

  result.style.display = "flex";
  result.className = "result";

  if (usuario === USUARIO_CORRETO) {
    if (senha === SENHA_CORRETA) {
      result.classList.add("result-sucesso");
      document.getElementById("result-icon").textContent = "✅";
      document.getElementById("result-msg").textContent = "Login bem-sucedido!";
    } else {
      result.classList.add("result-aviso");
      document.getElementById("result-icon").textContent = "⚠️";
      document.getElementById("result-msg").textContent = "Senha incorreta!";
    }
  } else {
    result.classList.add("result-erro");
    document.getElementById("result-icon").textContent = "❌";
    document.getElementById("result-msg").textContent = "Usuário não encontrado!";
  }
}

document.addEventListener("keydown", function (e) {
  if (e.key === "Enter") verificarLogin();
});