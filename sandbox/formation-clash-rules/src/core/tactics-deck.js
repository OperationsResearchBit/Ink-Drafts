import { CARD_TYPES, playCard } from "./tactics-cards.js";

function assertCard(card, index) {
  if (!card || typeof card !== "object" || Array.isArray(card)) {
    throw new TypeError(`card at index ${index} must be an object`);
  }
  if (typeof card.id !== "string" || !card.id.trim() || card.id !== card.id.trim()) {
    throw new TypeError(`card at index ${index} has an invalid id`);
  }
  if (!Object.values(CARD_TYPES).includes(card.type)) {
    throw new RangeError(`card at index ${index} has an invalid type`);
  }
  if (!Number.isSafeInteger(card.cost) || card.cost < 0) {
    throw new RangeError(`card at index ${index} has an invalid cost`);
  }
  if (typeof card.effect !== "function") throw new TypeError(`card at index ${index} has no effect`);
}

export class TacticsDeck {
  constructor(cards) {
    if (!Array.isArray(cards)) throw new TypeError("cards must be an array");
    cards.forEach(assertCard);
    this.drawPile = cards.map(card => ({ ...card, zone: "deck" }));
    this.hand = [];
    this.field = [];
    this.discardPile = [];
  }

  shuffle(random = Math.random) {
    if (typeof random !== "function") throw new TypeError("random must be a function");
    const shuffled = [...this.drawPile];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const roll = random();
      if (typeof roll !== "number" || !Number.isFinite(roll) || roll < 0 || roll >= 1) {
        throw new RangeError("shuffle random values must be in [0, 1)");
      }
      const j = Math.floor(roll * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    this.drawPile = shuffled;
    return this;
  }

  draw(count = 1) {
    if (!Number.isSafeInteger(count) || count < 0) {
      throw new RangeError("draw count must be a non-negative safe integer");
    }
    const drawn = [];
    for (let i = 0; i < count && this.drawPile.length > 0; i += 1) {
      const card = this.drawPile.shift();
      card.zone = "hand";
      this.hand.push(card);
      drawn.push(card);
    }
    return drawn;
  }

  play(index, state) {
    if (!Number.isSafeInteger(index) || index < 0 || index >= this.hand.length) return false;
    const card = this.hand[index];
    if (!playCard(card, state)) return false;
    this.hand.splice(index, 1);
    if (card.zone === "discard") this.discardPile.push(card);
    else this.field.push(card);
    return true;
  }

  discard(index) {
    if (!Number.isSafeInteger(index) || index < 0 || index >= this.hand.length) return false;
    const [card] = this.hand.splice(index, 1);
    card.zone = "discard";
    this.discardPile.push(card);
    return true;
  }

  get counts() {
    return Object.freeze({
      draw: this.drawPile.length,
      hand: this.hand.length,
      field: this.field.length,
      discard: this.discardPile.length,
    });
  }
}
