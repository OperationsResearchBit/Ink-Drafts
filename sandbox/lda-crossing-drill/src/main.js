import { mountDrillTracker } from "./ui/lda-easel.js";

const root = document.getElementById("app");

if (!root) {
  throw new Error("The #app element is missing.");
}

mountDrillTracker(root);
