
const mazoEspadasASCII = [
  'A♠️', '2♠️', '3♠️', '4♠️', '5♠️', '6♠️', '7♠️', '8♠️', '9♠️', '10♠️', 'J♠️', 'Q♠️', 'K♠️'
];

//Tu codigo aqui  👈;

/**
 * Busca el índice de una carta en el arreglo de cartas.
 * @param {Array} deck 
 * @param {*} card 
 * @returns {number} 
 */
const findIndex = (deck, card) => {
  if (!Array.isArray(deck)) throw new TypeError('deck debe ser un arreglo');
  return deck.findIndex(c => c === card);
};
console.log(findIndex(mazoEspadasASCII, 'K♠️')); // 12