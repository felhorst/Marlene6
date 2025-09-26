const mazoEspadasASCII = [
  'A♠️', '2♠️', '3♠️', '4♠️', '5♠️', '6♠️', '7♠️', '8♠️', '9♠️', '10♠️', 'J♠️', 'Q♠️', 'K♠️'
];

//Tu codigo aqui 👈;
const doesStackIncludeOddCard = deck => {
  return !deck.every(carta => {
    let valor = carta.replace('♠️', '');
    if (valor === 'A') valor = 1;
    else if (valor === 'J') valor = 11;
    else if (valor === 'Q') valor = 12;
    else if (valor === 'K') valor = 13;
    else valor = parseInt(valor);
    return valor % 2 === 0; // true si es par
  });
};

console.log(doesStackIncludeOddCard(mazoEspadasASCII)); // true