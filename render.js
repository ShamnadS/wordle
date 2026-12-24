const r = require("raylib");
const { createGameEnv } = require("./game");

const setup = () => {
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

    world.screenHeight = 600;
    world.screenWidth = 600;

    createGameEnv(world);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screenWidth, world.screenHeight, "Wordle");

    world.selectedWord = world.game.selectWord();

    r.SetTargetFPS(60);
    return world;
};


const update = (world) => {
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


const draw = (world) => {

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

const running = (world) => {
    return world.running ? !r.WindowShouldClose() : r.WindowShouldClose();

};

const teardown = () => {
    r.CloseWindow();
};

module.exports = {
    setup,
    update,
    draw,
    running,
    teardown,
};




