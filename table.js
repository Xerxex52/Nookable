(() => {
  const table = document.querySelector('.table-demo');
  const deck = table.querySelector('.deck');
  const score = table.querySelector('output');
  const [, found, complete, cardLabel, ...names] = JSON.parse(table.dataset.labels);
  const pieces = ['camera', 'guitar', 'lantern'];
  let first, timeout, pairs;

  function describe(card, faceUp) {
    const position = Array.from(deck.children).indexOf(card) + 1;
    card.setAttribute('aria-label', faceUp ? cardLabel + ' ' + position + ' · ' + names[Number(card.dataset.piece)] : cardLabel + ' ' + position);
  }
  function show(card, faceUp) {
    card.classList.toggle('face-up', faceUp);
    describe(card, faceUp);
  }
  function turn(card) {
    if (timeout || card.classList.contains('face-up')) return;
    show(card, true);
    if (!first) {
      first = card;
      return;
    }
    const previous = first;
    first = null;
    if (previous.dataset.piece === card.dataset.piece) {
      [previous, card].forEach(match => {
        match.classList.add('matched');
        match.setAttribute('aria-disabled', 'true');
      });
      pairs += 1;
      score.textContent = pairs === pieces.length ? complete : found + ' · ' + pairs + '/3';
    } else {
      timeout = setTimeout(() => {
        show(previous, false);
        show(card, false);
        timeout = null;
      }, 1050);
    }
  }
  function deal() {
    clearTimeout(timeout);
    first = timeout = null;
    pairs = 0;
    const order = [0, 0, 1, 1, 2, 2];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    deck.replaceChildren();
    order.forEach(piece => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'playing-card';
      card.dataset.piece = piece;
      const symbol = document.createElement('span');
      symbol.textContent = '✧';
      symbol.setAttribute('aria-hidden', 'true');
      const image = document.createElement('img');
      image.src = table.dataset.assets + pieces[piece] + '.png';
      image.alt = '';
      card.append(symbol, image);
      deck.append(card);
      describe(card, false);
      card.addEventListener('click', () => turn(card));
    });
    score.textContent = found + ' · 0/3';
  }
  table.querySelector('.restart').addEventListener('click', deal);
  deal();
  table.hidden = false;
  document.querySelector('[data-demo-link]').hidden = false;
})();
