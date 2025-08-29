const lista = document.getElementById("lista");
const inputItem = document.getElementById("item");
const inputQtd = document.getElementById("quantidade");
const btnAdicionar = document.getElementById("adicionar");

let itens = JSON.parse(localStorage.getItem("listaMercado")) || [];

// Renderizar lista
function renderLista() {
  lista.innerHTML = "";
  itens.forEach((obj, index) => {
    const li = document.createElement("li");
    if (obj.pego) li.classList.add("pego");

    const span = document.createElement("span");
    span.textContent = `${obj.qtd}x ${obj.nome}`;

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const btnPego = document.createElement("button");
    btnPego.textContent = "✔";
    btnPego.classList.add("btn-pego");
    btnPego.onclick = () => marcarPego(index);

    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "🗑";
    btnExcluir.classList.add("btn-excluir");
    btnExcluir.onclick = () => excluirItem(index);

    actions.appendChild(btnPego);
    actions.appendChild(btnExcluir);

    li.appendChild(span);
    li.appendChild(actions);
    lista.appendChild(li);
  });

  localStorage.setItem("listaMercado", JSON.stringify(itens));
}

// Adicionar item
btnAdicionar.addEventListener("click", () => {
  const nome = inputItem.value.trim();
  const qtd = inputQtd.value;

  if (nome && qtd > 0) {
    itens.push({ nome, qtd, pego: false });
    inputItem.value = "";
    inputQtd.value = "";
    renderLista();
  }
});

// Marcar como pego
function marcarPego(index) {
  itens[index].pego = !itens[index].pego;
  renderLista();
}

// Excluir item
function excluirItem(index) {
  itens.splice(index, 1);
  renderLista();
}

// Render inicial
renderLista();
