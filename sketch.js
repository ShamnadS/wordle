const r = require("raylib");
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
    world.screenHeight = 600;
    world.screenWidth = 600;
    world.window = createWindows(world);
    world.grid = createGrid(world);
    world.game = createGame(world);



    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screenWidth, world.screenHeight, "Wordle");

    world.selectedWord = world.game.selectWord();

    r.SetTargetFPS(60);

    return world;
};


const update = function (world) {
    const { MENU, PLAYING, WON, LOST, LOADING } = world.states;
    const { game } = world;

    switch (world.state) {
        case MENU: game.updateMenu(world);
            break;
        case PLAYING: game.updatePlaying(world);
            game.hasSubmitted(world);
            game.evaluateGuess(world);
            break;
        case WON: game.handlePostGameActions(world);
            break;
        case LOST: game.handleLostGameActions(world);
            break;
        case LOADING: game.handleLoadingActions();
            break;
    }

};


const draw = function (world) {

    const { MENU, PLAYING, WON, LOST, LOADING } = world.states;
    const { window, grid } = world;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    switch (world.state) {
        case MENU: window.drawMainMenu();
            break;
        case PLAYING: grid.drawGrid();
            grid.drawSubmittedWord();
            break;
        case WON: window.drawWinMenu();
            break;
        case LOST: window.drawLossMenu();
            break;
        case LOADING: window.drawLoadingScreen();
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



