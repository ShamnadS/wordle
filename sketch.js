const r = require("raylib");
const { updateMenu, updatePlaying, hasSubmitted, evaluateGuess, selectWord } = require("./updateMenu");
const { drawMenu, createGameField, displaySubmittedWord, provideWinMenu, provideMenu } = require("./drawMenu");

const setup = function () {
    const world = {
        states: {
            MENU: "MENU",
            PLAYING: "PLAYING",
            WON: "WON",
            LOST: "LOST",
            LOADING: "LOADING",
        },
        words: ["HELLO", "WORLD"],
    };
    world.guesses = [];
    world.matchStatus = [];
    world.state = world.states.MENU;
    world.currentGuess = "";
    world.running = true;
    world.lodingStatus = false;
    world.loadingBarWidth = 0;
    world.nextState = world.states.PLAYING;

    world.screenHeight = world.screenWidth = 600;
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screenWidth, world.screenHeight, "Wordle");
    r.SetTargetFPS(60);

    return world;
};

function exitGame(world) {
    if (r.IsKeyPressed(r.KEY_E)) {
        world.running = false;
    }
}

const startNewRound = (world) => {
    if (r.IsKeyPressed(r.KEY_SPACE)) {
        selectWord(world);
        world.guesses = [];
        world.matchStatus = [];
        world.state = world.states.PLAYING;
    }
}

const handlePostGameActions = (world) => {
    exitGame(world);
    startNewRound(world);
}

const retry = (world) => {
    if (r.IsKeyPressed(r.KEY_R)) {
        world.guesses = [];
        world.matchStatus = [];
        world.state = world.states.PLAYING;
    }
}
const handleLostGameActions = (world) => {
    retry(world);
    exitGame(world);
    startNewRound(world);
}

const handleLoadingActions = (world) => {
    if (world.loadingBarWidth <= 580)
        world.loadingBarWidth += 10;

    if (world.loadingBarWidth === 580) {
        world.state = world.nextState;
        world.loadingBarWidth = 0;
    }
}

const update = function (world) {
    const { MENU, PLAYING, WON, LOST, LOADING } = world.states;
    switch (world.state) {
        case MENU: updateMenu(world);
            break;
        case PLAYING: updatePlaying(world);
            hasSubmitted(world);
            evaluateGuess(world);
            break;
        case WON: handlePostGameActions(world);
            break;
        case LOST: handleLostGameActions(world);
            break;
        case LOADING: handleLoadingActions(world);
            break;
    }

};

const provideLoading = (world) => {
    const { loadingBarWidth } = world;

    r.DrawText("Loading...", 250, 500, 30, r.PINK);
    r.DrawRectangle(10, 555, 580, 10, r.GRAY);
    r.DrawRectangle(10, 555, loadingBarWidth, 10, r.PINK);
}

const draw = function (world) {
    const { MENU, PLAYING, WON, LOST, LOADING } = world.states;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    switch (world.state) {
        case MENU: drawMenu();
            break;
        case PLAYING: createGameField(world);
            displaySubmittedWord(world);
            break;
        case WON: provideWinMenu(world);
            break;
        case LOST: provideMenu(world);
            break;
        case LOADING: provideLoading(world);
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



