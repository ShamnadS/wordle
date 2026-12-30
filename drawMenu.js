const r = require("raylib");
const { createDimensions } = require("./dimensions");

const createWindows = (world) => {
    const dimensions = createDimensions(world);

    const drawText = (text, properties, font) =>
        r.DrawTextEx(
            font,
            text,
            properties,
            properties.fontSize,
            1,
            properties.color,
        );

    const drawBackgroundRec = (properties) =>
        r.DrawRectangleRec(properties, properties.color);

    return {
        drawMainMenu: () => {
            const { mainTitle, mainInstruction } = dimensions;

            drawText("WORDLE", mainTitle, world.fonts.font3);
            drawText(
                "PRESS ENTER TO START",
                mainInstruction,
                world.fonts.font2,
            );
        },

        drawLossMenu: () => {
            const {
                lossTitle,
                nextWordInstruction,
                exitInstruction,
                retryInstruction,
            } = dimensions;

            drawText("DON'T GIVE UP!", lossTitle, world.fonts.font1);
            drawText(
                "PRESS SPACE TO PLAY AGAIN",
                nextWordInstruction,
                world.fonts.font2,
            );
            drawText("PRESS E TO EXIT", exitInstruction, world.fonts.font2);
            drawText("PRESS R TO RETRY", retryInstruction, world.fonts.font2);
        },

        drawWinMenu: () => {
            const {
                winTitle,
                nextWordInstruction,
                exitInstruction,
                selectedWordText,
            } = dimensions;

            drawText("YOU GOT IT!", winTitle, world.fonts.font1);
            drawText(
                "PRESS SPACE TO PLAY AGAIN",
                nextWordInstruction,
                world.fonts.font2,
            );
            drawText("PRESS E TO EXIT", exitInstruction, world.fonts.font2);
            drawText(
                ` "${world.selectedWord}"`,
                selectedWordText,
                world.fonts.font2,
            );
        },

        drawLoadingScreen: () => {
            const { loadingBar, loadingBarBackground, loadingText } =
                dimensions;
            const { loadingBarWidth } = world;

            drawText("LOADING...", loadingText, world.fonts.font3);
            drawBackgroundRec(loadingBarBackground);
            r.DrawRectangle(
                loadingBar.x,
                loadingBar.y,
                loadingBarWidth,
                loadingBar.height,
                loadingBar.color,
            );
        },
    };
};

module.exports = {
    createWindows,
};
