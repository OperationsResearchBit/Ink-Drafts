/* System: events. Event deck draw and default-event effects. */

export const DEFAULT_EVENTS = Object.freeze({
  stealAMarch: Object.freeze({
    id: 'steal-a-march',
    name: 'Steal A March',
    type: 'default',
    effect: state => {
      state.extraActivation = true;
    },
  }),
  falseReports: Object.freeze({
    id: 'false-reports',
    name: 'False Reports',
    type: 'strategic-option',
    effect: state => {
      state.fogOfWar = true;
    },
  }),
});

export function drawEvent(deck, state) {
  if (!Array.isArray(deck)) throw new TypeError('deck must be an array');
  if (!state || typeof state !== 'object' || Array.isArray(state)) {
    throw new TypeError('state must be an object');
  }

  // An empty deck still resolves the default event effect; the supplied
  // version returned the card early without applying extraActivation.
  const card = deck.length > 0 ? deck.shift() : DEFAULT_EVENTS.stealAMarch;
  if (!card || typeof card !== 'object') {
    throw new TypeError('drawn event must be an object');
  }
  if (card.effect !== undefined && typeof card.effect !== 'function') {
    throw new TypeError('event.effect must be a function when provided');
  }
  card.effect?.(state);
  return card;
}
