const state = {
  screen: "menu",
  coins: 0,
  pollen: 0,
  nectar: 0,
  hiveHealth: 100,
  missionIndex: 0,
  inHive: false,
  cinematic: true,
  selectedBee: null,
  ownedBees: new Set(["Apis mellifera mellifera"]),
  activeThreat: null,
  previewTimer: null,
};

const missions = [
  ["Gathering Hope", "Collect pollen and return it to the hive to feed the brood."],
  ["Nectar Run", "Harvest nectar from mountain flowers and deposit it in the giant comb."],
  ["Wax Builders", "Bring enough resources to support worker bees building new cells."],
  ["Scout the Ridge", "Fly beyond the fixed mountain line and mark rich floral routes."],
  ["Guard Rotation", "Train at the hive entrance to react faster against hornet raids."],
  ["Brood Care", "Sustain food stores long enough for the next generation to hatch."],
  ["Rain Front", "Survive storm winds while recovering pollen from low valley blooms."],
  ["Mite Watch", "Detect early Varroa signs and reinforce colony resilience."],
  ["Signal of Smoke", "Navigate human activity without losing gathered nectar."],
  ["Queen's Request", "Deliver royal food ingredients deep into the inner hive."],
  ["Crabro Alarm", "Defend against an aggressive European hornet probing the entrance."],
  ["Velutina Shadow", "Break an ambush from Asian hornets before foragers are trapped."],
  ["Comb Expansion", "Fund giant honeycomb expansion by repeated pollen deliveries."],
  ["High Pass Pollination", "Cross high mountain flowers to preserve wild ecosystem balance."],
  ["Nightfall Return", "Return safely during low light while avoiding predators."],
  ["Swarm Coordination", "Synchronize with bot bees gathering nectar in formation."],
  ["Winter Stores", "Prepare survival reserves for a prolonged cold cycle."],
  ["Last Bloom", "Rescue pollen from the season's final meadow bloom."],
  ["Siege of the Hive", "Withstand a coordinated hornet attack while guarding larvae."],
  ["Final Colony Oath", "Secure the hive and preserve the legacy of Earth's final bees."],
];

const loreLines = [
  "We were once countless. Now one colony breathes under a bruised sky.",
  "Varroa clung to our sisters like living shadows, draining tomorrow from their wings.",
  "Hornets came at dawn, and the meadow went silent under torn flight paths.",
  "The mountains remain fixed and ancient, but our numbers fall with each season.",
  "Humans forgot our names, yet every fruit and flower still remembers us.",
  "Apis mellifera iberiensis fought in dry winds, stubborn and relentless.",
  "Apis mellifera ligustica carried calm strength through broken orchards.",
  "The queen does not ask for glory. She asks for one more sunrise.",
  "Each cell in this giant hive is a monument to a bee that never returned.",
  "If we fail, spring will have no choir.",
  "Vespa crabro tests the gate with iron jaws and patient hunger.",
  "Vespa velutina circles like a storm, waiting for hesitation.",
  "Varroa returns in silence. Collapse begins quietly, then all at once.",
  "The brood trembles when alarm pheromones flood the comb.",
  "In the black between heartbeats, we choose duty over fear.",
  "Our dance language maps the world so the colony may live another day.",
  "The hive interior glows like amber cathedrals, vast beyond one bee's life.",
  "Outside, the world is impossibly large; inside, every wingbeat matters.",
  "This is not only survival. It is witness.",
  "Final record: The last colony still lives. For now.",
];

const shopCatalog = [
  {
    name: "Apis mellifera iberiensis",
    price: 140,
    description: "Dark-toned Iberian honey bee adapted to hot, dry Mediterranean climates.",
    traits: ["Heat resilience", "Defensive temperament", "Efficient mountain foraging"],
    color: "linear-gradient(90deg, #2f2b2b 15%, #8a6a3a 55%, #161515 85%)",
  },
  {
    name: "Apis mellifera ligustica",
    price: 120,
    description: "Italian honey bee with bright bands, known for gentle behavior and productivity.",
    traits: ["Gentle colony behavior", "High brood expansion", "Strong nectar conversion"],
    color: "linear-gradient(90deg, #ffcf59 20%, #352910 55%, #f4bf42 88%)",
  },
  {
    name: "Apis mellifera carnica",
    price: 160,
    description: "Carniolan subspecies with calm temperament and rapid spring buildup.",
    traits: ["Rapid spring growth", "Winter efficiency", "High orientation accuracy"],
    color: "linear-gradient(90deg, #9f9d9b 20%, #222 50%, #b9b6b3 85%)",
  },
];

const els = {
  coins: document.getElementById("coins"),
  pollen: document.getElementById("pollen"),
  nectar: document.getElementById("nectar"),
  health: document.getElementById("health"),
  missionTitle: document.getElementById("mission-title"),
  missionDesc: document.getElementById("mission-desc"),
  loreOverlay: document.getElementById("lore-overlay"),
  loreText: document.getElementById("lore-text"),
  toastStack: document.getElementById("toast-stack"),
  worldWrap: document.getElementById("world-wrap"),
  worldLabel: document.getElementById("world-label"),
  combatPanel: document.getElementById("combat-panel"),
  threatText: document.getElementById("threat-text"),
  cinematicOverlay: document.getElementById("cinematic-overlay"),
  beeModel: document.getElementById("bee-model"),
  previewName: document.getElementById("preview-name"),
  previewDescription: document.getElementById("preview-description"),
  previewTraits: document.getElementById("preview-traits"),
  buyBtn: document.getElementById("buy-btn"),
  shopItems: document.getElementById("shop-items"),
  eventLog: document.getElementById("event-log"),
  previewWorldWrap: document.getElementById("preview-world-wrap"),
  previewWorldLabel: document.getElementById("preview-world-label"),
  previewHeadline: document.getElementById("preview-headline"),
  previewSteps: document.getElementById("preview-steps"),
};

function setScreen(screen) {
  if (screen !== "preview") stopPreviewDemo();
  state.screen = screen;
  document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("active"));
  document.getElementById(`${screen}-screen`).classList.add("active");
}

function updateHUD() {
  els.coins.textContent = state.coins;
  els.pollen.textContent = state.pollen;
  els.nectar.textContent = state.nectar;
  els.health.textContent = `${Math.max(0, state.hiveHealth).toFixed(0)}%`;
}

function updateMissionDisplay() {
  const [title, desc] = missions[state.missionIndex] || ["All Missions Complete", "The last colony endures."];
  els.missionTitle.textContent = `${state.missionIndex + 1}/20 · ${title}`;
  els.missionDesc.textContent = desc;
}

function unlockLore() {
  const text = loreLines[state.missionIndex] || "The chronicle has ended.";
  els.loreText.textContent = text;
  els.loreOverlay.classList.remove("hidden");
}

function showToast(message, danger = false) {
  const div = document.createElement("div");
  div.className = "toast";
  div.textContent = message;
  if (!danger) div.style.borderLeftColor = "#5ec6ff";
  els.toastStack.appendChild(div);
  setTimeout(() => div.remove(), 5200);
}

function addEvent(msg) {
  const item = document.createElement("li");
  item.textContent = msg;
  els.eventLog.prepend(item);
}

function completeMission() {
  if (state.missionIndex >= missions.length - 1) {
    showToast("All 20 missions complete. Earth's final colony still stands.");
    return;
  }
  state.missionIndex += 1;
  state.coins += 75;
  updateHUD();
  updateMissionDisplay();
  unlockLore();
}

function startThreat(type) {
  state.activeThreat = type;
  els.combatPanel.classList.remove("hidden");
  els.threatText.textContent =
    type === "velutina"
      ? "Vespa velutina assault incoming at hive entrance!"
      : "Vespa crabro raiders breach outer defense!";
  addEvent(`Threat detected: ${els.threatText.textContent}`);
}

function resolveThreat(defense) {
  if (!state.activeThreat) return;
  const success = Math.random() > 0.25;
  if (success) {
    state.coins += 40;
    addEvent(`Defense successful with ${defense}. Hive stabilized.`);
    showToast("Hornet threat repelled. +40 coins");
    state.activeThreat = null;
    els.combatPanel.classList.add("hidden");
  } else {
    state.hiveHealth -= 8;
    addEvent(`Defense weakened. Hornets damaged foragers.`);
    showToast("Defense failed. Hive health reduced.", true);
  }
  updateHUD();
}

function runVarroaDecline() {
  const hit = Math.random();
  if (hit < 0.35) {
    const drop = 3 + Math.random() * 5;
    state.hiveHealth -= drop;
    const msg = `Varroa pressure rising: colony vitality dropping (${drop.toFixed(1)}%).`;
    showToast(msg, true);
    addEvent(msg);
    updateHUD();
  }
}

function toggleHive() {
  state.inHive = !state.inHive;
  els.worldWrap.classList.toggle("inside", state.inHive);
  els.worldLabel.textContent = state.inHive
    ? "Inside Hive · Giant Honeycomb Cathedral"
    : "Outside World · Hyperreal Mountains";
  document.getElementById("toggle-hive-btn").textContent = state.inHive ? "Exit Hive" : "Enter Hive";
}

function stopPreviewDemo() {
  if (state.previewTimer) {
    clearInterval(state.previewTimer);
    state.previewTimer = null;
  }
}

function setPreviewScene(inside) {
  els.previewWorldWrap.classList.toggle("inside", inside);
  els.previewWorldLabel.textContent = inside
    ? "Interior · Catedral de panales gigantes"
    : "Exterior · Montañas hiperrealistas";
}

function addPreviewStep(text) {
  const li = document.createElement("li");
  li.textContent = text;
  els.previewSteps.appendChild(li);
}

function startPreviewDemo() {
  stopPreviewDemo();
  els.previewSteps.innerHTML = "";
  const sequence = [
    "Despegue en tercera persona: alas activadas y enjambre en movimiento.",
    "Acercamiento a flores alpinas: recolectas polen y néctar.",
    "Regresas por la piquera y entras a la colmena gigante.",
    "Depositas recursos para sostener la cría y ganas monedas.",
    "Evento hostil: Vespa velutina detectada, se activa modo combate.",
    "Alerta sanitaria: Varroa reduce la salud y aparecen mensajes críticos.",
    "Se desbloquea nueva misión y lore dramático en pantalla negra.",
  ];

  let index = 0;
  addPreviewStep(sequence[index]);
  els.previewHeadline.textContent = sequence[index];
  setPreviewScene(false);

  state.previewTimer = setInterval(() => {
    index = (index + 1) % sequence.length;
    const inside = index === 2 || index === 3;
    setPreviewScene(inside);
    els.previewHeadline.textContent = sequence[index];
    addPreviewStep(sequence[index]);
    if (els.previewSteps.children.length > 9) {
      els.previewSteps.removeChild(els.previewSteps.firstChild);
    }
  }, 2500);
}

function renderShop() {
  els.shopItems.innerHTML = "";
  shopCatalog.forEach((bee) => {
    const card = document.createElement("article");
    card.className = "shop-item";
    card.innerHTML = `<div><h4>${bee.name}</h4><p>${bee.description}</p><small>${bee.price} coins</small></div><button>Preview</button>`;
    card.querySelector("button").addEventListener("click", () => selectBee(bee, card));
    els.shopItems.appendChild(card);
  });
}

function selectBee(bee, card) {
  state.selectedBee = bee;
  document.querySelectorAll(".shop-item").forEach((el) => el.classList.remove("selected"));
  card.classList.add("selected");
  els.beeModel.style.background = bee.color;
  els.previewName.textContent = bee.name;
  els.previewDescription.textContent = bee.description;
  els.previewTraits.innerHTML = bee.traits.map((t) => `<li>${t}</li>`).join("");
  const owned = state.ownedBees.has(bee.name);
  els.buyBtn.disabled = owned;
  els.buyBtn.textContent = owned ? "Owned" : `Buy for ${bee.price} coins`;
}

function buySelectedBee() {
  const bee = state.selectedBee;
  if (!bee) return;
  if (state.coins < bee.price) {
    showToast("Not enough coins for this subspecies.", true);
    return;
  }
  state.coins -= bee.price;
  state.ownedBees.add(bee.name);
  updateHUD();
  showToast(`${bee.name} acquired.`);
  els.buyBtn.disabled = true;
  els.buyBtn.textContent = "Owned";
}

document.getElementById("play-btn").addEventListener("click", () => {
  setScreen("game");
  updateMissionDisplay();
  unlockLore();
  showToast("Mission 1 started: Collect pollen and return to hive.");
});

document.getElementById("shop-btn").addEventListener("click", () => setScreen("shop"));
document.getElementById("preview-btn").addEventListener("click", () => setScreen("preview"));
document.getElementById("config-btn").addEventListener("click", () => setScreen("config"));
document.querySelectorAll(".back-btn").forEach((btn) =>
  btn.addEventListener("click", () => setScreen(btn.dataset.back)),
);
document.getElementById("close-lore-btn").addEventListener("click", () => els.loreOverlay.classList.add("hidden"));
document.getElementById("collect-pollen-btn").addEventListener("click", () => {
  state.pollen += 8;
  state.coins += 12;
  updateHUD();
  showToast("Pollen collected in mountain flowers.");
});
document.getElementById("collect-nectar-btn").addEventListener("click", () => {
  state.nectar += 6;
  state.coins += 9;
  updateHUD();
  showToast("Nectar collected.");
});
document.getElementById("deposit-btn").addEventListener("click", () => {
  if (state.pollen + state.nectar <= 0) {
    showToast("No resources to deposit.", true);
    return;
  }
  const reward = state.pollen * 2 + state.nectar * 2;
  state.coins += reward;
  state.pollen = 0;
  state.nectar = 0;
  updateHUD();
  showToast(`Resources deposited. +${reward} coins`);
});
document.getElementById("toggle-hive-btn").addEventListener("click", toggleHive);
document.getElementById("complete-objective-btn").addEventListener("click", completeMission);
document.querySelectorAll("[data-defense]").forEach((btn) =>
  btn.addEventListener("click", () => resolveThreat(btn.dataset.defense)),
);
document.getElementById("buy-btn").addEventListener("click", buySelectedBee);
document.getElementById("start-preview-demo-btn").addEventListener("click", startPreviewDemo);
document.getElementById("stop-preview-demo-btn").addEventListener("click", stopPreviewDemo);
document.getElementById("cinematic-toggle").addEventListener("change", (e) => {
  state.cinematic = e.target.checked;
  els.cinematicOverlay.classList.toggle("hidden", !state.cinematic);
});

setInterval(() => {
  const roll = Math.random();
  if (!state.activeThreat && roll < 0.15) {
    startThreat(Math.random() < 0.5 ? "velutina" : "crabro");
  }
}, 12000);

setInterval(runVarroaDecline, 10000);

renderShop();
updateHUD();
updateMissionDisplay();
