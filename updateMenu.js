const r = require("raylib");

const selectWord = (world) => {
    world.selectedWord = world.words[r.GetRandomValue(0, world.words.length - 1)];
}

const updateMenu = (world) => {
    if (r.IsKeyPressed(r.KEY_ENTER)) {
        selectWord(world);
        world.state = world.states.LOADING;
        world.nextState = world.states.PLAYING;
    }

};

const updatePlaying = (world) => {

    let char = r.GetCharPressed();

    while (char !== 0) {
        if (world.currentGuess.length < 5) {
            world.currentGuess += String.fromCharCode(char).toUpperCase();
        }
        char = r.GetCharPressed();
    }

    if (r.IsKeyPressed(r.KEY_BACKSPACE)) {
        world.currentGuess = world.currentGuess.slice(0, -1);
    }
};

function generateFeedback(world, selectedWord, guessedWord) {
    world.feedback = [];
    for (let i = 0; i < 5; i++) {
        world.feedback.push(
            selectedWord[i] === guessedWord[i] ? "correct" : "wrong"
        );
    }
}

function submitGuess(world) {
    world.guesses.push(world.currentGuess.split(""));
    world.currentGuess = "";
}

function hasSubmitted(world) {
    world.isSubmitted = r.IsKeyPressed(r.KEY_ENTER) && world.currentGuess.length === 5;
}

function checkWinCondition(world) {
    const isWon = world.guesses.at(-1)?.join("") === world.selectedWord;
    if (isWon) {
        world.state = world.states.LOADING;
        world.nextState = world.states.WON;
    }
    return isWon;
}

const generateLetterFeedback = (world, selectedWord, guessedWord) => {
    const row = [];

    for (let index = 0; index < selectedWord.length; index++) {
        row.push(selectedWord.includes(guessedWord[index]) ? 1 : 0);

        if (guessedWord[index] === selectedWord[index])
            row[index] = 2;
    }

    world.matchStatus.push(row);
}

function checkLoseCondition(world, isWon) {
    if (world.guesses.length === 6 && !isWon) {
        world.state = world.states.LOADING;
        world.nextState = world.states.LOST;
    }
}

function evaluateGuess(world) {
    if (world.isSubmitted) {

        const selectedWord = world.selectedWord.split("");

        submitGuess(world);
        const guessedWord = world.guesses[world.guesses.length - 1];
        generateLetterFeedback(world, selectedWord, guessedWord);
        generateFeedback(world, selectedWord, guessedWord);
        const isWon = checkWinCondition(world);
        checkLoseCondition(world, isWon);

    }
}

module.exports = {
    updateMenu,
    updatePlaying,
    evaluateGuess,
    hasSubmitted,
    selectWord,
}