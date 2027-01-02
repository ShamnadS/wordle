const r = require("raylib");
const { createDimensions } = require("./dimensions");
const { drawText, drawTile, drawBackgroundRec } = require("./utils/drawing");

const drawLetters = (
    guessIndex,
    guesses,
    charIndex,
    world,
    textX,
    textY,
    dimensions,
) => {
    if (
        guessIndex === guesses.length &&
        charIndex < world.currentGuess.length
    ) {
        r.DrawTextEx(
            world.fonts.font1,
            world.currentGuess[charIndex],
            { x: textX, y: textY },
            dimensions.letter.fontSize,
            2,
            dimensions.letter.color,
        );
    }
};

const getLetterPosition = (tileX, tile, textLength, tileY, dimensions) => {
    const textX = tileX + (tile.width - textLength) / 2;
    const textY = tileY + (tile.height - dimensions.letter.fontSize) / 2;
    return { textX, textY };
};

const getTilePosition = (tile, charIndex, guessIndex) => {
    const tileX = tile.startX + charIndex * (tile.width + tile.gapX);
    const tileY = tile.startY + guessIndex * (tile.height + tile.gapY);
    return { tileX, tileY };
};
const createGrid = (world) => {
    const dimensions = createDimensions(world);

    const tile = dimensions.tile;

    return {
        drawGrid: (guesses) => {
            drawText("WORDLE", dimensions.title, world.fonts.font3);

            for (let charIndex = 0; charIndex < 5; charIndex++) {
                for (let guessIndex = 0; guessIndex < 6; guessIndex++) {
                    const textLength = r.MeasureText("A", 30);
                    const { tileX, tileY } = getTilePosition(
                        tile,
                        charIndex,
                        guessIndex,
                    );

                    const { textX, textY } = getLetterPosition(
                        tileX,
                        tile,
                        textLength,
                        tileY,
                        dimensions,
                    );

                    drawTile(
                        tileX,
                        tileY,
                        tile.width,
                        tile.height,
                        tile.borderColor,
                    );

                    drawLetters(
                        guessIndex,
                        guesses,
                        charIndex,
                        world,
                        textX,
                        textY,
                        dimensions,
                    );
                }
            }
        },

        drawSubmittedWord: (guesses, matchStatus) => {
            for (let rowIndex = 0; rowIndex < guesses.length; rowIndex++) {
                for (let colIndex = 0; colIndex < 5; colIndex++) {
                    const tileX =
                        tile.startX + colIndex * (tile.width + tile.gapX);
                    const tileY =
                        tile.startY + rowIndex * (tile.height + tile.gapY);

                    const textLength = r.MeasureText(
                        "A",
                        dimensions.letter.fontSize,
                    );
                    const textX = tileX + (tile.width - textLength) / 2;
                    const textY =
                        tileY + (tile.height - dimensions.letter.fontSize) / 2;

                    const color =
                        dimensions.feedbackColors[
                            matchStatus[rowIndex][colIndex]
                        ];

                    drawBackgroundRec({
                        x: tileX,
                        y: tileY,
                        width: tile.width,
                        height: tile.height,
                        color,
                    });

                    r.DrawTextEx(
                        world.fonts.font1,
                        guesses[rowIndex][colIndex],
                        { x: textX, y: textY },
                        dimensions.letter.fontSize,
                        2,
                        dimensions.letter.color,
                    );
                }
            }
        },
    };
};

module.exports = {
    createGrid,
};
