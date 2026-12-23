# Files

## sketch.js

``` const r = require("raylib");
const { createGrid } = require("./grid");
const { createWindows } = require("./drawMenu");
const { createGame } = require("./game");

const setup = function () {
    const world = {

        states: {
            MENU: "MENU",
            PLAYING: "PLAYING",
            WON: "WON",
            LOST: "LOST",
            LOADING: "LOADING",
        },
        words: [
            "APPLE", "GRAPE", "MANGO", "PEACH", "LEMON", "BERRY", "CHAIR", "TABLE", "HOUSE", "PLANT"],
    };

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
    world.selectedWord = world.game.selectWord();


    world.screenHeight = 600;
    world.screenWidth = 600;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screenWidth, world.screenHeight, "Wordle");
    r.SetTargetFPS(60);

    return world;
};


const update = function (world) {
    const { MENU, PLAYING, WON, LOST, LOADING } = world.states;

    switch (world.state) {
        case MENU: world.game.updateMenu(world);
            break;
        case PLAYING: world.game.updatePlaying(world);
            world.game.hasSubmitted(world);
            world.game.evaluateGuess(world);
            break;
        case WON: world.game.handlePostGameActions(world);
            break;
        case LOST: world.game.handleLostGameActions(world);
            break;
        case LOADING: world.game.handleLoadingActions();
            break;
    }

};


const draw = function (world) {

    const { MENU, PLAYING, WON, LOST, LOADING } = world.states;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    switch (world.state) {
        case MENU: world.window.drawMainMenu();
            break;
        case PLAYING: world.grid.drawGrid();
            world.grid.drawSubmittedWord();
            break;
        case WON: world.window.drawWinMenu();
            break;
        case LOST: world.window.drawLossMenu();
            break;
        case LOADING: world.window.drawLoadingScreen();
            break;
    }

    r.EndDrawing();
};

const running = function (world) {
    return world.running ? !r.WindowShouldClose() : r.WindowShouldClose();

};

const teardown = function () {
    r.CloseWindow();
};

module.exports = {
    setup,
    update,
    draw,
    running,
    teardown,
};

```

## drawMenu.js

``` const r = require("raylib");

const createWindows = (world) => {

    return {
        drawMainMenu: function () {
            r.DrawText("WORDLE", 100, 100, 90, { r: 212, g: 119, b: 139, a: 255 });
            r.DrawText("Press ENTER to start.", 60, 500, 40, { r: 117, g: 70, b: 83, a: 255 });
        },

        drawLossMenu: function () {
            const textLength = r.MeasureText("The mystery remains unsolved!", 40);
            r.DrawRectangleRounded({ x: 44, y: 144, width: textLength * 0.8, height: 40 }, 10, 10, { r: 212, g: 119, b: 139, a: 255 });
            r.DrawRectangleRec({ x: 5, y: 455, width: 590, height: 150 }, { r: 212, g: 119, b: 139, a: 255 });
            r.DrawText("The mystery remains unsolved!", 54, 150, 30, r.WHITE);
            r.DrawText("press SPACE to get next word", 10, 500, 20, r.WHITE);
            r.DrawText("press ESC to exit", 400, 500, 20, r.WHITE);
            r.DrawText("press R to retry", 200, 550, 20, r.WHITE);
        },
        drawWinMenu: function () {
            const textLength = r.MeasureText("MYSTERY SOLVED", 50);
            r.DrawRectangleRounded({ x: 64, y: 144, width: textLength + 10, height: 50 }, 0.2, 10, { r: 212, g: 119, b: 139, a: 255 });
            r.DrawRectangleRec({ x: 5, y: 455, width: 590, height: 150 }, { r: 212, g: 119, b: 139, a: 255 });
            r.DrawText(`you found the correct one "${world.selectedWord}"`, 30, 70, 30, r.GRAY);
            r.DrawText("MYSTERY SOLVED", 70, 150, 50, r.WHITE);
            r.DrawText("press SPACE to get next word", 10, 500, 20, r.WHITE);
            r.DrawText("press ESC to exit", 400, 500, 20, r.WHITE);
        },
        drawLoadingScreen: function () {
            r.DrawText("Loading...", 250, 500, 30, r.PINK);
            r.DrawRectangle(10, 555, 580, 10, r.GRAY);
            r.DrawRectangle(10, 555, world.loadingBarWidth, 10, r.PINK);
        },
    }
}



module.exports = {
    createWindows,
}
```

## grid.js

``` const r = require("raylib");

const createGrid = (world) => {

    return {
        drawGrid: function () {
            r.DrawText("WORDLE", 230, 10, 30, { r: 212, g: 119, b: 139, a: 255 });
            for (let rowIndex = 0; rowIndex < 5; rowIndex++) {
                for (let colIndex = 0; colIndex < 6; colIndex++) {

                    const textLength = r.MeasureText("A", 30);
                    const tileX = 152 + (rowIndex * 60);
                    const tileY = 50 + (colIndex * 60);
                    const textX = tileX + (55 - textLength) / 2;
                    const textY = tileY + (55 - 30) / 2;

                    r.DrawRectangleLines(tileX, tileY, 55, 55, r.GRAY);

                    if (colIndex === world.guesses.length && rowIndex < world.currentGuess.length) {
                        r.DrawText(world.currentGuess[rowIndex], textX, textY, 30, r.GRAY);
                    }
                }
            }

        },

        drawSubmittedWord: function () {
            const pallete = {
                0: r.DARKGRAY,
                1: r.YELLOW,
                2: r.GREEN,
            }

            for (let i = 0; i < world.guesses.length; i++) {
                for (let j = 0; j < 5; j++) {
                    const textLength = r.MeasureText("A", 30);
                    const tileX = 152 + (j * 60);
                    const tileY = 50 + (i * 60);
                    const textX = tileX + (55 - textLength) / 2;
                    const textY = tileY + (55 - 30) / 2;
                    const color = pallete[world.matchStatus[i][j] % 3];
                    r.DrawRectangle(tileX, tileY, 55, 55, color);
                    r.DrawText(world.guesses[i][j], textX, textY, 30, r.GRAY);
                }
            }
        },
    }
}

module.exports = {
    createGrid,
}
```

## game.js

``` const r = require("raylib");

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

const exitGame = () => {
    if (r.IsKeyPressed(r.KEY_E)) {
        world.running = false;
    }
};

const startNewRound = (world) => {
    if (r.IsKeyPressed(r.KEY_SPACE)) {
        selectWord(world);
        world.guesses = [];
        world.matchStatus = [];
        world.state = world.states.PLAYING;
    }
};

const createGame = function (world) {
    let loadingBarWidth = 0;
    return {
        selectWord: function () {
            return world.words[r.GetRandomValue(0, world.words.length - 1)];
        },
        updateMenu: function () {
            if (r.IsKeyPressed(r.KEY_ENTER)) {
                world.state = world.states.LOADING;
                world.nextState = world.states.PLAYING;
            }

        },
        updatePlaying: function () {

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
        hasSubmitted: function (world) {
            world.isSubmitted = r.IsKeyPressed(r.KEY_ENTER) && world.currentGuess.length === 5;
        },
        evaluateGuess: function (world) {
            if (world.isSubmitted) {

                const selectedWord = world.selectedWord.split("");

                submitGuess(world);
                const guessedWord = world.guesses[world.guesses.length - 1];
                generateLetterFeedback(world, selectedWord, guessedWord);
                generateFeedback(world, selectedWord, guessedWord);
                const isWon = checkWinCondition(world);
                checkLoseCondition(world, isWon);

            }
        },
        handlePostGameActions: () => {
            exitGame(world);
            startNewRound(world);
        },
        retry: () => {
            if (r.IsKeyPressed(r.KEY_R)) {
                world.guesses = [];
                world.matchStatus = [];
                world.state = world.states.PLAYING;
            }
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
    createGame
}
```