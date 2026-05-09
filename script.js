const STORAGE_KEY = "ficha-detetive-v1";

const sections = {
  suspects: [
    ["Sargento - Bigode", "Cor do peão - Amarelo"],
    ["Florista - Dona Branca", "Cor do peão - Branco"],
    ["Chef de cozinha Tony Gourmet", "Cor do peão - Marrom"],
    ["Mordomo - James", "Cor do peão - Azul"],
    ["Médica - Dona Violeta", "Cor do peão - Rosa"],
    ["Dançarina - Srta. Rosa", "Cor do peão - Vermelho"],
    ["Coveiro - Sérgio Soturno", "Cor do peão - Preto"],
    ["Advogado - Sr. Marinho", "Cor do peão - Verde"]
  ],
  weapons: [
    ["Espingarda", ""],
    ["Pá", ""],
    ["Pé-de-cabra", ""],
    ["Tesoura", ""],
    ["Arma química", ""],
    ["Veneno", ""],
    ["Soco inglês", ""],
    ["Faca", ""]
  ],
  places: [
    ["Prefeitura", ""],
    ["Restaurante", ""],
    ["Floricultura", ""],
    ["Boate", ""],
    ["Hospital", ""],
    ["Mansão", ""],
    ["Cemitério", ""],
    ["Praça", ""],
    ["Hotel", ""],
    ["Banco", ""],
    ["Estação de trem", ""]
  ]
};

const states = ["", "no", "maybe", "yes"];
const storage = loadState();
const notes = document.querySelector("#notes");

renderSection("suspects", document.querySelector("#suspectsRows"));
renderSection("weapons", document.querySelector("#weaponsRows"));
renderSection("places", document.querySelector("#placesRows"));

notes.value = storage.notes || "";
notes.addEventListener("input", () => {
  storage.notes = notes.value;
  saveState();
});

document.querySelector("#resetButton").addEventListener("click", () => {
  const shouldReset = window.confirm("Limpar todas as marcações e anotações?");

  if (!shouldReset) {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
});

function renderSection(sectionId, target) {
  sections[sectionId].forEach(([title, subtitle], rowIndex) => {
    const row = document.createElement("div");
    row.className = "row";

    const label = document.createElement("div");
    label.className = "item-label";

    const titleEl = document.createElement("span");
    titleEl.className = "item-title";
    titleEl.textContent = title;
    label.appendChild(titleEl);

    if (subtitle) {
      const subtitleEl = document.createElement("span");
      subtitleEl.className = "item-subtitle";
      subtitleEl.textContent = subtitle;
      label.appendChild(subtitleEl);
    }

    row.appendChild(label);

    for (let playerIndex = 0; playerIndex < 4; playerIndex += 1) {
      const cell = document.createElement("button");
      const key = getCellKey(sectionId, rowIndex, playerIndex);
      const state = storage.cells[key] || "";

      cell.className = "cell";
      cell.type = "button";
      cell.dataset.state = state;
      cell.setAttribute("aria-label", `${title}, coluna ${playerIndex + 1}`);
      cell.addEventListener("click", () => cycleCell(cell, key));
      row.appendChild(cell);
    }

    target.appendChild(row);
  });
}

function cycleCell(cell, key) {
  const currentIndex = states.indexOf(cell.dataset.state);
  const nextState = states[(currentIndex + 1) % states.length];

  cell.dataset.state = nextState;

  if (nextState) {
    storage.cells[key] = nextState;
  } else {
    delete storage.cells[key];
  }

  saveState();
}

function getCellKey(sectionId, rowIndex, playerIndex) {
  return `${sectionId}:${rowIndex}:${playerIndex}`;
}

function loadState() {
  try {
    const rawState = localStorage.getItem(STORAGE_KEY);
    const parsedState = rawState ? JSON.parse(rawState) : {};

    return {
      cells: parsedState.cells || {},
      notes: parsedState.notes || ""
    };
  } catch {
    return {
      cells: {},
      notes: ""
    };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(storage));
}
