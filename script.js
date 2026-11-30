// Marca de novo as tarefas que foram salvas no navegador.
const tarefas = document.querySelectorAll(".item-tarefa input");
const textoProgresso = document.querySelector("#texto-progresso");
const barra = document.querySelector("#barra-concluida");
const chave = "tarefas-da-agenda";
const tarefasSalvas = JSON.parse(localStorage.getItem(chave) || "[]");

// Lê as tarefas salvas e escuta quando uma caixa é marcada.
tarefas.forEach((tarefa) => {
  tarefa.checked = tarefasSalvas.includes(tarefa.id);
  tarefa.addEventListener("change", atualizarProgresso);
});

function atualizarProgresso() {
  const concluidas = [...tarefas].filter((tarefa) => tarefa.checked);
  const porcentagem = Math.round((concluidas.length / tarefas.length) * 100);
  const idsConcluidos = concluidas.map((tarefa) => tarefa.id);
  const barraCompleta = document.querySelector(".barra-progresso");

  textoProgresso.textContent = `${concluidas.length} de ${tarefas.length} concluídas`;
  barra.style.width = `${porcentagem}%`;
  barraCompleta.setAttribute("aria-valuenow", porcentagem);
  localStorage.setItem(chave, JSON.stringify(idsConcluidos));
}

atualizarProgresso();
