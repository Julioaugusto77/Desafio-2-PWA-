var RAPIDAPI_KEY = "de8ef9b2c1msh86a993717d2004dp12fcd8jsn50195292278e";

var favoritos = JSON.parse(localStorage.getItem("fitsearch_favoritos") || "{}");

function salvarFavoritos() {
  localStorage.setItem("fitsearch_favoritos", JSON.stringify(favoritos));
}

function toggleFavorito(ex, btnEl, cardEl) {
  var id = ex.id;
  if (favoritos[id]) {
    delete favoritos[id];
    btnEl.classList.remove("ativo");
    btnEl.setAttribute("aria-label", "Adicionar aos favoritos");
    cardEl.classList.remove("favorited");
    if (navigator.vibrate) navigator.vibrate(50);
  } else {
    favoritos[id] = ex;
    btnEl.classList.add("ativo");
    btnEl.setAttribute("aria-label", "Remover dos favoritos");
    cardEl.classList.add("favorited");
    if (navigator.vibrate) navigator.vibrate([60, 30, 60]);
  }
  salvarFavoritos();
  renderizarFavoritos();
}

function criarCard(ex) {
  var card = document.createElement("div");
  card.className = "card" + (favoritos[ex.id] ? " favorited" : "");
  card.dataset.id = ex.id;

  var gifHtml = ex.gifUrl
    ? "<img src='" + ex.gifUrl + "' alt='Animação do exercício " + ex.name + "' loading='lazy' />"
    : "<span class='gif-placeholder' aria-hidden='true'>🏋️</span>";

  var favClass = favoritos[ex.id] ? "btn-fav ativo" : "btn-fav";
  var favLabel = favoritos[ex.id] ? "Remover dos favoritos" : "Adicionar aos favoritos";

  card.innerHTML =
    "<div class='card-gif'>" + gifHtml + "</div>" +
    "<div class='card-body'>" +
      "<div class='card-header'>" +
        "<h3>" + ex.name + "</h3>" +
        "<button class='" + favClass + "' aria-label='" + favLabel + "'>★</button>" +
      "</div>" +
      "<div class='tags'>" +
        "<span class='tag musculo'>" + ex.target + "</span>" +
        "<span class='tag equipamento'>" + ex.equipment + "</span>" +
      "</div>" +
    "</div>";

  var btnFav = card.querySelector(".btn-fav");
  btnFav.addEventListener("click", function () {
    toggleFavorito(ex, btnFav, card);
  });

  return card;
}

function renderizarFavoritos() {
  var area = document.getElementById("favoritos-area");
  var lista = document.getElementById("lista-favoritos");
  var itens = Object.values(favoritos);

  if (itens.length === 0) {
    area.style.display = "none";
    lista.innerHTML = "";
    return;
  }

  area.style.display = "block";
  lista.innerHTML = "";
  itens.forEach(function (ex) {
    lista.appendChild(criarCard(ex));
  });
}

function criarSkeleton() {
  var el = document.createElement("div");
  el.className = "skeleton";
  el.innerHTML =
    "<div class='skeleton-img'></div>" +
    "<div class='skeleton-lines'>" +
      "<div class='skeleton-line medium'></div>" +
      "<div class='skeleton-line short'></div>" +
    "</div>";
  return el;
}

async function buscarExercicios() {
  var grupo = document.getElementById("grupo-muscular").value;
  var statusEl = document.getElementById("status");
  var listaEl = document.getElementById("lista-exercicios");

  if (!grupo) {
    statusEl.textContent = "Escolha um grupo muscular primeiro.";
    listaEl.innerHTML = "";
    return;
  }

  statusEl.textContent = "Carregando...";
  listaEl.innerHTML = "";

  for (var s = 0; s < 6; s++) {
    listaEl.appendChild(criarSkeleton());
  }

  try {
    var url = "https://exercisedb.p.rapidapi.com/exercises/bodyPart/" + encodeURIComponent(grupo) + "?limit=20&offset=0";

    var resposta = await fetch(url, {
      method: "GET",
      headers: {
        "x-rapidapi-key": RAPIDAPI_KEY,
        "x-rapidapi-host": "exercisedb.p.rapidapi.com",
        "Content-Type": "application/json"
      }
    });

    if (!resposta.ok) {
      throw new Error("Erro " + resposta.status);
    }

    var dados = await resposta.json();
    listaEl.innerHTML = "";

    if (dados.length === 0) {
      statusEl.textContent = "Nenhum exercício encontrado.";
      return;
    }

    statusEl.textContent = dados.length + " exercícios encontrados";

    for (var i = 0; i < dados.length; i++) {
      listaEl.appendChild(criarCard(dados[i]));
    }

  } catch (erro) {
    listaEl.innerHTML = "";
    statusEl.textContent = "Erro ao buscar: " + erro.message;
  }
}

renderizarFavoritos();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("/sw.js").catch(function () {});
  });
}
