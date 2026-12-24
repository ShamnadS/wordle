const r = require("raylib");
const { createGrid } = require("./grid");
const { createWindows } = require("./drawMenu");

const createGameEnv = (world) => {
    world.guesses = [];
    world.matchStatus = [];
    world.state = world.states.MENU;
    world.loadingBarWidth = 0;
    world.currentGuess = "";
    world.running = true;
    world.lodingStatus = false;
    world.nextState = world.states.PLAYING;
    world.window = createWindows(world);
    world.grid = createGrid(world);
    world.game = createGame(world);
}


const generateFeedback = (world, selectedWord, guessedWord) => {
    world.feedback = [];
    for (let index = 0; index < 5; index++) {
        world.feedback.push(
            selectedWord[index] === guessedWord[index] ? "correct" : "wrong"
        );
    }
}

const submitGuess = (world) => {
    world.guesses.push(world.currentGuess.split(""));
    world.currentGuess = "";
}


const checkWinCondition = (world) => {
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

const checkLoseCondition = (world, isWon) => {
    if (world.guesses.length === 6 && !isWon) {
        world.state = world.states.LOADING;
        world.nextState = world.states.LOST;
    }
}

const exitGame = (world) => {
    if (r.IsKeyPressed(r.KEY_E)) {
        world.running = false;
    }
};

const startNewRound = (world) => {
    if (r.IsKeyPressed(r.KEY_SPACE)) {
        world.selectedWord = world.game.selectWord();
        world.guesses = [];
        world.matchStatus = [];
        world.state = world.states.PLAYING;
    }
};

const retry = () => {
    if (r.IsKeyPressed(r.KEY_R)) {
        world.guesses = [];
        world.matchStatus = [];
        world.state = world.states.PLAYING;
    }
}

const createGame = (world) => {

    return {
        selectWord: () => {
            return world.words[r.GetRandomValue(0, world.words.length - 1)];
        },
        updateMenu: () => {
            if (r.IsKeyPressed(r.KEY_ENTER)) {
                world.state = world.states.LOADING;
                world.nextState = world.states.PLAYING;
            }

        },

        updatePlaying: () => {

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
        },

        hasSubmitted: (world) => {
            world.isSubmitted = r.IsKeyPressed(r.KEY_ENTER) && world.currentGuess.length === 5;
        },

        evaluateGuess: (world) => {
            if (!world.isSubmitted) return;

            const selectedWord = world.selectedWord.split("");

            submitGuess(world);
            const guessedWord = world.guesses[world.guesses.length - 1];

            generateLetterFeedback(world, selectedWord, guessedWord);
            generateFeedback(world, selectedWord, guessedWord);

            const isWon = checkWinCondition(world);
            checkLoseCondition(world, isWon);

        },

        handlePostGameActions: () => {
            exitGame(world);
            startNewRound(world);
        },

        handleLostGameActions: () => {
            retry(world);
            exitGame(world);
            startNewRound(world);
        },

        handleLoadingActions: () => {
            if (world.loadingBarWidth <= 580)
                world.loadingBarWidth += 10;

            if (world.loadingBarWidth === 580) {
                world.state = world.nextState;
                world.loadingBarWidth = 0;
            }
        },
    }
}
module.exports = {
    createGame,
    createGameEnv,
}