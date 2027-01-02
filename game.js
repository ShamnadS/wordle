const r = require("raylib");
const { createGrid } = require("./grid");
const { createWindows } = require("./drawMenu");
const {
    submitGuess,
    exitGame,
    startNewRound,
    retry,
} = require("./gameControls");

const {
    generateLetterFeedback,
    generateFeedback,
    checkWinCondition,
    checkLoseCondition,
} = require("./wordEvaluator");

const createGameEnv = (world) => {
    world.state = world.states.MENU;
    world.loadingBarWidth = 0;
    world.currentGuess = "";
    world.running = true;
    world.lodingStatus = false;
    world.nextState = world.states.PLAYING;
    world.window = createWindows(world);
    world.grid = createGrid(world);
    world.game = createGame(world);
};

const createGame = (world) => {
    const loadingEnd = 580;
    const loadingBarSpeed = 10;
    const guesses = [];
    const matchStatus = [];
    return {
        getWords: () => {
            return [
                "APPLE",
                // "GRAPE",
                // "MANGO",
                // "PEACH",
                // "LEMON",
                // "BERRY",
                // "CHAIR",
                // "TABLE",
                // "HOUSE",
                // "PLANT",
                // "BREAD",
                // "WATER",
                // "SUGAR",
                // "HONEY",
                // "CLOUD",
                // "STONE",
                // "RIVER",
                // "OCEAN",
                // "BEACH",
                // "LIGHT",
                // "NIGHT",
                // "DREAM",
                // "SMILE",
                // "HEART",
                // "MUSIC",
                // "DANCE",
                // "HAPPY",
                // "ANGEL",
                // "TIGER",
                // "HORSE",
                // "ZEBRA",
                // "SNAKE",
                // "EAGLE",
                // "SHARK",
                // "WHALE",
                // "SHEEP",
                // "MOUSE",
                // "ROBOT",
                // "PHONE",
                // "RADIO",
                // "CLOCK",
                // "WATCH",
                // "PAPER",
                // "PENNY",
                // "BOOKS",
                // "GLASS",
                // "PLATE",
                // "SPOON",
                // "KNIFE",
                // "FORKS",
                // "GREEN",
                // "BLACK",
                // "WHITE",
                // "BROWN",
                // "PINKS",
                // "REDUX",
                // "NORTH",
                // "SOUTH",
                // "EASTS",
                // "WESTS",
                // "TRAIN",
                // "PLANE",
                // "TRUCK",
                // "CYCLE",
                // "MOTOR",
                // "HOUSE",
                // "ROOMS",
                // "DOORS",
                // "WALLS",
                // "FLOOR",
                // "SWEET",
                // "SALTY",
                // "SPICY",
                // "JUICY",
                // "FRESH",
                // "QUICK",
                // "SLOWW",
                // "BRAVE",
                // "SMART",
                // "SHARP",
                // "ROUND",
                // "SQUARE",
                // "CLEAN",
                // "DIRTY",
                // "EMPTY",
                // "FRUIT",
                // "MELON",
                // "OLIVE",
                // "ONION",
                // "MINTS",
                // "TOMATO",
                // "CANDY",
                // "COOKIE",
                // "CAKES",
                // "PIZZA",
                // "STORM",
                // "WINDY",
                // "RAINY",
                // "SUNNY",
                "SNOWY",
            ];
        },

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
            let key = r.GetKeyPressed();

            while (key != 0) {
                if (key < r.KEY_A || key > r.KEY_Z) {
                    key = r.GetKeyPressed();
                    continue;
                }

                if (world.currentGuess.length < 5) {
                    world.currentGuess +=
                        String.fromCharCode(key).toUpperCase();
                }
                key = r.GetKeyPressed();
            }

            if (r.IsKeyPressed(r.KEY_BACKSPACE)) {
                world.currentGuess = world.currentGuess.slice(0, -1);
            }
        },

        hasSubmitted: () => {
            world.isSubmitted =
                r.IsKeyPressed(r.KEY_ENTER) && world.currentGuess.length === 5;
        },

        evaluateGuess: () => {
            if (!world.isSubmitted) return;

            const selectedWord = world.selectedWord.split("");

            submitGuess(world, guesses);
            const guessedWord = guesses[guesses.length - 1];

            generateLetterFeedback(selectedWord, guessedWord, matchStatus);
            generateFeedback(world, selectedWord, guessedWord);

            const isWon = checkWinCondition(world, guesses);
            checkLoseCondition(world, guesses, isWon);
        },

        handlePostGameActions: () => {
            exitGame(world);
            startNewRound(world, guesses, matchStatus);
        },

        handleLostGameActions: () => {
            retry(world, guesses, matchStatus);
            exitGame(world);
            startNewRound(world, guesses, matchStatus);
        },

        handleLoadingActions: () => {
            if (world.loadingBarWidth <= loadingEnd)
                world.loadingBarWidth += loadingBarSpeed;

            if (world.loadingBarWidth === loadingEnd) {
                world.state = world.nextState;
                world.loadingBarWidth = 0;
            }
        },

        getGuesses: () => {
            return guesses;
        },

        getMatchStatus: () => {
            return matchStatus;
        },
    };
};
module.exports = {
    createGame,
    createGameEnv,
};
