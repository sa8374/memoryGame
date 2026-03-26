const symbols = ['🍎', '🍊', '🍋', '🍇', '🍓', '🍒', '🥝', '🍑'];
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timerInterval = null;
let seconds = 0;
let isLocked = false;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    seconds = 0;
    timerInterval = setInterval(() => {
        seconds++;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        document.getElementById('timer').textContent = 
            `Время: ${mins}:${secs.toString().padStart(2, '0')}`;
    }, 1000);
}

function createBoard() {
    const board = document.getElementById('board');
    board.innerHTML = '';
    const deck = shuffle([...symbols, ...symbols]);
    
    deck.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.symbol = symbol;
        card.dataset.index = index;
        card.addEventListener('click', () => flipCard(card));
        board.appendChild(card);
        cards.push(card);
    });
}

function flipCard(card) {
    if (isLocked || card.classList.contains('flipped') || card.classList.contains('matched')) {
        return;
    }
    
    card.classList.add('flipped');
    card.textContent = card.dataset.symbol;
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        document.getElementById('moves').textContent = `Ходы: ${moves}`;
        checkMatch();
    }
}

function checkMatch() {
    isLocked = true;
    const [card1, card2] = flippedCards;

    if (card1.dataset.symbol === card2.dataset.symbol) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        flippedCards = [];
        isLocked = false;

        if (matchedPairs === symbols.length) {
            clearInterval(timerInterval);
            document.getElementById('message').textContent = 'Победа!';
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.textContent = '';
            card2.textContent = '';
            flippedCards = [];
            isLocked = false;
        }, 1000);
    }
}

function newGame() {
    clearInterval(timerInterval);
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    isLocked = false;
    seconds = 0;
    
    document.getElementById('moves').textContent = 'Ходы: 0';
    document.getElementById('timer').textContent = 'Время: 0:00';
    document.getElementById('message').textContent = '';
    
    createBoard();
    startTimer();
}

createBoard();
startTimer();
