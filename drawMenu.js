const r = require("raylib");

const createDimensions = (world) => ({
    mainTitle: {
        x: world.screenWidth * 0.167,
        y: world.screenHeight * 0.167,
        fontSize: world.screenHeight * 0.15,
        color: { r: 212, g: 119, b: 139, a: 255 }
    },

    mainInstruction: {
        x: world.screenWidth * 0.1,
        y: world.screenHeight * 0.833,
        fontSize: world.screenHeight * 0.067,
        color: { r: 117, g: 70, b: 83, a: 255 }
    },

    lossTitleBackground: {
        x: world.screenWidth * 0.073,
        y: world.screenHeight * 0.24,
        width: world.screenWidth * 0.8,
        height: world.screenHeight * 0.067,
        roundness: 10,
        segments: 10,
        color: { r: 212, g: 119, b: 139, a: 255 }
    },

    lossTitle: {
        x: world.screenWidth * 0.09,
        y: world.screenHeight * 0.25,
        fontSize: world.screenHeight * 0.05,
        color: r.WHITE
    },

    lossBackground: {
        x: world.screenWidth * 0.008,
        y: world.screenHeight * 0.758,
        width: world.screenWidth * 0.983,
        height: world.screenHeight * 0.25,
        color: { r: 212, g: 119, b: 139, a: 255 }
    },

    nextWordInstruction: {
        x: world.screenWidth * 0.017,
        y: world.screenHeight * 0.833,
        fontSize: world.screenHeight * 0.033,
        color: r.WHITE
    },

    exitInstruction: {
        x: world.screenWidth * 0.667,
        y: world.screenHeight * 0.833,
        fontSize: world.screenHeight * 0.033,
        color: r.WHITE
    },

    retryInstruction: {
        x: world.screenWidth * 0.333,
        y: world.screenHeight * 0.917,
        fontSize: world.screenHeight * 0.033,
        color: r.WHITE
    },

    winTitleBackground: {
        x: world.screenWidth * 0.107,
        y: world.screenHeight * 0.24,
        width: world.screenWidth * 0.8,
        height: world.screenHeight * 0.083,
        roundness: 0.2,
        segments: 10,
        color: { r: 212, g: 119, b: 139, a: 255 }
    },
    winBackground: {
        x: world.screenWidth * 0.008,
        y: world.screenHeight * 0.758,
        width: world.screenWidth * 0.983,
        height: world.screenHeight * 0.25,
        color: { r: 212, g: 119, b: 139, a: 255 }
    },

    winTitle: {
        x: world.screenWidth * 0.117,
        y: world.screenHeight * 0.25,
        fontSize: world.screenHeight * 0.083,
        color: r.WHITE
    },

    selectedWordText: {
        x: world.screenWidth * 0.05,
        y: world.screenHeight * 0.117,
        fontSize: world.screenHeight * 0.05,
        color: r.GRAY
    },

    loadingText: {
        x: world.screenWidth * 0.417,
        y: world.screenHeight * 0.833,
        fontSize: world.screenHeight * 0.05,
        color: r.PINK
    },

    loadingBarBackground: {
        x: world.screenWidth * 0.017,
        y: world.screenHeight * 0.925,
        width: world.screenWidth * 0.967,
        height: world.screenHeight * 0.017,
        color: r.GRAY
    },

    loadingBar: {
        x: world.screenWidth * 0.017,
        y: world.screenHeight * 0.925,
        height: world.screenHeight * 0.017,
        color: r.PINK
    }
});

const createWindows = (world) => {

    const dimensions = createDimensions(world);

    const drawText = function (text, properties) {
        r.DrawText(text, properties.x, properties.y, properties.fontSize, properties.color);
    }

    const drawBackgroundRounded = function (properties) {
        r.DrawRectangleRounded(properties, properties.roundness, properties.segments, properties.color);
    }

    const drawBackgroundRec = function (properties) {
        r.DrawRectangleRec(properties, properties.color);
    }

    return {
        drawMainMenu: function () {
            drawText("WORDLE", dimensions.mainTitle);
            drawText("Press ENTER to start.", dimensions.mainInstruction);
        },

        drawLossMenu: function () {
            drawBackgroundRounded(dimensions.lossTitleBackground);
            drawBackgroundRec(dimensions.lossBackground);
            drawText("The mystery remains unsolved!", dimensions.lossTitle);
            drawText("press SPACE to get next word", dimensions.nextWordInstruction);
            drawText("press ESC to exit", dimensions.exitInstruction);
            drawText("press R to retry", dimensions.retryInstruction);
        },
        drawWinMenu: function () {
            drawBackgroundRounded(dimensions.winTitleBackground);
            drawBackgroundRec(dimensions.winBackground);
            drawText("MYSTERY SOLVED", dimensions.winTitle);
            drawText("press SPACE to get next word", dimensions.nextWordInstruction);
            drawText("press ESC to exit", dimensions.exitInstruction);
            drawText(`you found the correct one "${world.selectedWord}"`, dimensions.selectedWordText);
        },
        drawLoadingScreen: function () {
            drawText("Loading...", dimensions.loadingText);
            drawBackgroundRec(dimensions.loadingBarBackground);
            r.DrawRectangle(dimensions.loadingBar.x, dimensions.loadingBar.y, world.loadingBarWidth, dimensions.loadingBar.height, dimensions.loadingBar.color);
        },
    }
}



module.exports = {
    createWindows,
}
