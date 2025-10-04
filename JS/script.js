const input = document.getElementById("tarefa-input");
const btnAdicionar = document.getElementById("adicionar-btn");
const lista = document.getElementById("lista-tarefas");

// Adiciona tarefa
btnAdicionar.addEventListener("click", adicionarTarefa);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") adicionarTarefa();
});

function adicionarTarefa() {
  const texto = input.value.trim();
  if (texto === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${texto}</span>
    <div class="acao">
      <button class="feito-btn">✔</button>
      <button class="remover-btn">✖</button>
    </div>
  `;

  // Botão concluir
  li.querySelector(".feito-btn").addEventListener("click", () => {
    li.classList.toggle("feito");
  });

  // Botão remover
  li.querySelector(".remover-btn").addEventListener("click", () => {
    li.remove();
  });

  lista.appendChild(li);
  input.value = "";
}
