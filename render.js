const r = require("raylib");
const { createGameEnv } = require("./game");
const { theme } = require("./gameTheme/themes");

const setup = (theme) => {
    const world = {
        states: {
            MENU: "MENU",
            PLAYING: "PLAYING",
            WON: "WON",
            LOST: "LOST",
            LOADING: "LOADING",
        },
    };

    world.selectedTheme = theme;
    world.screenHeight = 600;
    world.screenWidth = 600;

    createGameEnv(world);
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screenWidth, world.screenHeight, "Wordle");

    world.fonts = {
        font1: r.LoadFontEx("./fonts/SpaceMono.ttf", 160, 0, 0),
        font2: r.LoadFontEx("./fonts/SpaceMono-Regular.ttf", 160, 0, 0),
        font3: r.LoadFontEx("./fonts/Oxanium.ttf", 160, 0, 0),
    };

    world.words = world.game.getWords();
    world.selectedWord = world.game.selectWord();

    r.SetTargetFPS(60);
    return world;
};

const update = (world) => {
    const { MENU, PLAYING, WON, LOST, LOADING } = world.states;
    const { game } = world;

    switch (world.state) {
        case MENU:
            game.updateMenu(world);
            break;

        case PLAYING:
            game.updatePlaying(world);
            game.hasSubmitted(world);
            game.evaluateGuess(world);
            break;

        case WON:
            game.handlePostGameActions(world);
            break;

        case LOST:
            game.handleLostGameActions(world);
            break;

        case LOADING:
            game.handleLoadingActions();
            break;
    }
};

const draw = (world) => {
    const { MENU, PLAYING, WON, LOST, LOADING } = world.states;
    const { window, grid } = world;

    r.BeginDrawing();
    r.ClearBackground(theme[world.selectedTheme].background);
    const guesses = world.game.getGuesses();
    const matchStatus = world.game.getMatchStatus();

    switch (world.state) {
        case MENU:
            window.drawMainMenu();
            break;

        case PLAYING:
            grid.drawGrid(guesses, matchStatus);
            grid.drawSubmittedWord(guesses, matchStatus);
            break;

        case WON:
            window.drawWinMenu();
            break;

        case LOST:
            window.drawLossMenu();
            break;

        case LOADING:
            window.drawLoadingScreen();
            break;
    }

    r.EndDrawing();
};

const running = (world) => {
    return world.running ? !r.WindowShouldClose() : r.WindowShouldClose();
};

function unloadFont(fonts) {
    r.UnloadFont(fonts.font1);
    r.UnloadFont(fonts.font2);
    r.UnloadFont(fonts.font3);
}

const teardown = (world) => {
    unloadFont(world.fonts);
    r.CloseWindow();
};

module.exports = {
    setup,
    update,
    draw,
    running,
    teardown,
};
