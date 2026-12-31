import { createBase, tickBase, spend } from "./core/resources.js";
import { createArmy, trainUnit } from "./core/units.js";
import { resolveClash, seededRoll } from "./core/clash.js";
import { AllianceRegistry } from "./core/alliances.js";
import { renderWaterTexture } from "./ui/water-texture.js";
import { EaselBar } from "./ui/easel.js";
import { save, load } from "./core/save.js";

const canvas = document.getElementById("game");
const ctx = canvas?.getContext("2d");
if (!canvas || !ctx) throw new Error("The demo requires a canvas element with a 2D context.");

const backCanvas = document.createElement("canvas");
backCanvas.width = canvas.width;
backCanvas.height = canvas.height;
const backCtx = backCanvas.getContext("2d");
if (!backCtx) throw new Error("Offscreen canvas context is unavailable.");

const state = {
  faction: "alpha",
  base: createBase("player-1", "alpha"),
  army: createArmy("player-1", "alpha"),
  allianceId: null,
  events: {},
};
const enemyArmy = createArmy("player-2", "beta");
enemyArmy.units.infantry = 5;
enemyArmy.units.cavalry = 2;
const alliances = new AllianceRegistry();
let seed = 1;
let statusMessage = "Train units, form an alliance, or test a clash.";

function setStatus(message) {
  statusMessage = message;
  const status = document.getElementById("status");
  if (status) status.textContent = message;
}

const actions = {
  train(type) {
    const trained = trainUnit(state.base, state.army, type, 1, spend);
    setStatus(trained ? `Trained 1 ${type}.` : `Not enough resources to train ${type}.`);
  },
  attack() {
    const result = resolveClash(state.army, enemyArmy, seededRoll(seed++));
    setStatus(result.draw ? "Clash ended in a draw." : `Clash winner: ${result.winner}. Attrition spread: ${result.spread.toFixed(2)}.`);
  },
  alliance() {
    if (!alliances.alliances.has("alliance-1")) {
      alliances.create("alliance-1", "Field Alliance", "alpha");
      alliances.join("alliance-1", state.base.ownerId);
    }
    state.allianceId = "alliance-1";
    setStatus("Field Alliance created.");
  },
  save() {
    setStatus(save(state) ? "Local save stored in this browser." : "Save unavailable in this browser.");
  },
};

const bar = new EaselBar(canvas, actions);
for (const button of document.querySelectorAll("[data-action]")) {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    if (action === "train-infantry") actions.train("infantry");
    else if (action === "train-cavalry") actions.train("cavalry");
    else if (action === "train-artillery") actions.train("artillery");
    else if (action === "attack") actions.attack();
    else if (action === "alliance") actions.alliance();
    else if (action === "save") actions.save();
  });
}

const loaded = load();
if (loaded?.base && loaded?.army) {
  state.base = loaded.base;
  state.army = loaded.army;
  state.faction = loaded.faction ?? state.faction;
  state.allianceId = loaded.allianceId ?? null;
}
let last = performance.now();
let waterTimer = 0;
function drawForces() {
  ctx.save();
  try {
    ctx.fillStyle = "#e8dfc8";
    ctx.font = "14px monospace";
    ctx.fillText(`Your force  Inf ${state.army.units.infantry}  Cav ${state.army.units.cavalry}  Art ${state.army.units.artillery}`, 24, 100);
    ctx.fillText(`Enemy       Inf ${enemyArmy.units.infantry}  Cav ${enemyArmy.units.cavalry}`, 24, 124);
    ctx.fillText(`Stores      Food ${Math.floor(state.base.resources.food)}  Iron ${Math.floor(state.base.resources.iron)}  Gold ${Math.floor(state.base.resources.gold)}`, 24, 148);
    ctx.fillStyle = "#c8d8e5";
    ctx.fillText(statusMessage, 24, 182, canvas.width - 48);
  } finally { ctx.restore(); }
}
function frame(now) {
  const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
  last = now;
  tickBase(state.base, dt);
  waterTimer += dt;
  if (waterTimer >= 1 / 30) {
    renderWaterTexture(backCtx, backCanvas.width, backCanvas.height, now / 1000);
    waterTimer %= 1 / 30;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(backCanvas, 0, 0);
  bar.draw();
  drawForces();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
