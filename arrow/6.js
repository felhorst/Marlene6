const mazoEspadasASCII = [
  'A♠️', '2♠️', '3♠️', '4♠️', '5♠️', '6♠️', '7♠️', '8♠️', '9♠️', '10♠️', 'J♠️', 'Q♠️', 'K♠️'
];

//Tu codigo aqui 👈;
const getFirstEvenCardPosition = deck => {
  return deck.findIndex(carta => {
    let valor = carta.replace('♠️', '');
    if (valor === 'A') valor = 1;
    else if (valor === 'J') valor = 11;
    else if (valor === 'Q') valor = 12;
    else if (valor === 'K') valor = 13;
    else valor = parseInt(valor);
    return valor % 2 === 0;
  });
};

console.log(getFirstEvenCardPosition(mazoEspadasASCII)); // 1 