const checkWinCondition = (world, guesses) => {
    const isWon = guesses.at(-1)?.join("") === world.selectedWord;
    if (isWon) {
        world.state = world.states.LOADING;
        world.nextState = world.states.WON;
    }
    return isWon;
};

const generateFeedback = (world, selectedWord, guessedWord) =>
    (world.feedback = selectedWord.map((letter, index) =>
        letter === guessedWord[index] ? "correct" : "wrong",
    ));

const countLetters = (count, letter) =>
    letter in count ? count[letter]++ : (count[letter] = 1);

const generateLetterFeedback = (selectedWord, guessedWord, matchStatus) => {
    count = {};

    selectedWord.forEach((element) => {
        countLetters(count, element);
    });

    const result = guessedWord.map((element, index) => {
        if (selectedWord[index] === element && count[element] > 0) {
            count[element]--;
            return 2;
        }
        if (selectedWord.includes(element) && count[element] > 0) {
            count[element]--;
            return 1;
        }
        return 0;
    });
    matchStatus.push(result);
};

const checkLoseCondition = (world, guesses, isWon) => {
    if (guesses.length === 6 && !isWon) {
        world.state = world.states.LOADING;
        world.nextState = world.states.LOST;
    }
};

module.exports = {
    checkLoseCondition,
    generateFeedback,
    generateLetterFeedback,
    checkWinCondition,
};
