const r = require("raylib");
const { createDimensions } = require("./dimensions");

const createWindows = (world) => {
    const dimensions = createDimensions(world);

    const drawText = (text, properties) => r.DrawText(text, properties.x, properties.y, properties.fontSize, properties.color);

    const drawBackgroundRounded = (properties) => r.DrawRectangleRounded(properties, properties.roundness, properties.segments, properties.color);

    const drawBackgroundRec = (properties) => r.DrawRectangleRec(properties, properties.color);


    return {
        drawMainMenu: () => {
            const { mainTitle, mainInstruction } = dimensions;

            drawText("WORDLE", mainTitle);
            drawText("Press ENTER to start.", mainInstruction);
        },

        drawLossMenu: () => {
            const { lossTitleBackground, lossBackground, lossTitle, nextWordInstruction, exitInstruction, retryInstruction } = dimensions;

            drawBackgroundRounded(lossTitleBackground);
            drawBackgroundRec(lossBackground);
            drawText("The mystery remains unsolved!", lossTitle);
            drawText("press SPACE to get next word", nextWordInstruction);
            drawText("press E to exit", exitInstruction);
            drawText("press R to retry", retryInstruction);
        },

        drawWinMenu: () => {
            const { winTitleBackground, winBackground, winTitle, nextWordInstruction, exitInstruction, selectedWordText } = dimensions;

            drawBackgroundRounded(winTitleBackground);
            drawBackgroundRec(winBackground);
            drawText("MYSTERY SOLVED", winTitle);
            drawText("press SPACE to get next word", nextWordInstruction);
            drawText("press E to exit", exitInstruction);
            drawText(`you found the correct one "${world.selectedWord}"`, selectedWordText);
        },

        drawLoadingScreen: () => {
            const { loadingBar, loadingBarBackground, loadingText } = dimensions;
            const { loadingBarWidth } = world;

            drawText("Loading...", loadingText);
            drawBackgroundRec(loadingBarBackground);
            r.DrawRectangle(loadingBar.x, loadingBar.y, loadingBarWidth, loadingBar.height, loadingBar.color);
        },
    }
}



module.exports = {
    createWindows,
}
