const r = require("raylib");
const { theme } = require("./gameTheme/themes");

// const config = {
//     mainTitle: {
//         x: 0.167,
//         y: 0.167,
//     },
// };

const createDimensions = (world) => ({
    mainTitle: {
        x: world.screenWidth * 0.19,
        y: world.screenHeight * 0.167,
        fontSize: world.screenHeight * 0.15,
        color: theme[world.selectedTheme].gold,
    },

    selectedWordText: {
        x: world.screenWidth * 0.41,
        y: world.screenHeight * 0.25,
        fontSize: world.screenHeight * 0.05,
        color: r.GRAY,
    },

    mainInstruction: {
        x: world.screenWidth * 0.2,
        y: world.screenHeight * 0.833,
        fontSize: world.screenHeight * 0.067,
        color: theme[world.selectedTheme].muted,
    },

    lossTitle: {
        x: world.screenWidth * 0.33,
        y: world.screenHeight * 0.25,
        fontSize: world.screenHeight * 0.06,
        color: theme[world.selectedTheme].text,
    },

    nextWordInstruction: {
        x: world.screenWidth * 0.12,
        y: world.screenHeight * 0.833,
        fontSize: world.screenHeight * 0.033,
        color: theme[world.selectedTheme].mint,
    },

    exitInstruction: {
        x: world.screenWidth * 0.667,
        y: world.screenHeight * 0.833,
        fontSize: world.screenHeight * 0.033,
        color: theme[world.selectedTheme].mint,
    },

    retryInstruction: {
        x: world.screenWidth * 0.35,
        y: world.screenHeight * 0.917,
        fontSize: world.screenHeight * 0.033,
        color: theme[world.selectedTheme].mint,
    },

    winTitle: {
        x: world.screenWidth * 0.33,
        y: world.screenHeight * 0.117,
        fontSize: world.screenHeight * 0.083,
        color: theme[world.selectedTheme].text,
    },

    loadingText: {
        x: world.screenWidth * 0.417,
        y: world.screenHeight * 0.833,
        fontSize: world.screenHeight * 0.05,
        color: theme[world.selectedTheme].muted,
    },

    loadingBarBackground: {
        x: world.screenWidth * 0.017,
        y: world.screenHeight * 0.925,
        width: world.screenWidth * 0.967,
        height: world.screenHeight * 0.017,
        color: theme[world.selectedTheme].surface,
    },

    loadingBar: {
        x: world.screenWidth * 0.017,
        y: world.screenHeight * 0.925,
        height: world.screenHeight * 0.017,
        color: theme[world.selectedTheme].mint,
    },

    title: {
        x: world.screenWidth * 0.383,
        y: world.screenHeight * 0.017,
        fontSize: world.screenHeight * 0.05,
        color: theme[world.selectedTheme].gold,
    },

    tile: {
        startX: world.screenWidth * 0.253,
        startY: world.screenHeight * 0.083,
        width: world.screenWidth * 0.092,
        height: world.screenHeight * 0.092,
        gapX: world.screenWidth * 0.0083,
        gapY: world.screenHeight * 0.0083,
        borderColor: theme[world.selectedTheme].border,
    },

    letter: {
        fontSize: world.screenHeight * 0.05,
        color: theme[world.selectedTheme].character,
    },

    feedbackColors: {
        0: theme[world.selectedTheme].absent,
        1: theme[world.selectedTheme].present,
        2: theme[world.selectedTheme].correct,
    },
});

module.exports = {
    createDimensions,
};
