const r = require("raylib");

const submitGuess = (world, guesses) => {
    guesses.push(world.currentGuess.split(""));
    world.currentGuess = "";
};

const exitGame = (world) => {
    if (r.IsKeyPressed(r.KEY_E)) {
        world.running = false;
    }
};

const startNewRound = (world, guesses, matchStatus) => {
    if (r.IsKeyPressed(r.KEY_SPACE)) {
        world.selectedWord = world.game.selectWord();
        guesses.splice(0);
        matchStatus.splice(0);
        world.state = world.states.PLAYING;
    }
};

const retry = (world, guesses, matchStatus) => {
    if (r.IsKeyPressed(r.KEY_R)) {
        guesses.splice(0);
        matchStatus.splice(0);
        world.state = world.states.PLAYING;
    }
};
module.exports = {
    retry,
    submitGuess,
    exitGame,
    startNewRound,
};
