

const mazoEspadasASCII = [
  'A♠️', '2♠️', '3♠️', '4♠️', '5♠️', '6♠️', '7♠️', '8♠️', '9♠️', '10♠️', 'J♠️', 'Q♠️', 'K♠️'
];

//Tu codigo aqui  👈;

/**
 * Verifica si una carta existe en el arreglo de cartas.
 * @param {Array} deck 
 * @param {*} card 
 * @returns {boolean} 
 */
const findCard = (deck, card) => {
  if (!Array.isArray(deck)) throw new TypeError('deck debe ser un arreglo');
  return deck.includes(card);
};


console.log(findCard(mazoEspadasASCII, '5♠️'));   // true → la carta sí está
console.log(findCard(mazoEspadasASCII, 'Q♠️'));   // true → la carta sí está
console.log(findCard(mazoEspadasASCII, 'Z♠️'));   // false → la carta no está