const r = require("raylib");
const { createDimensions } = require("./dimensions");
const { theme } = require("./gameTheme/themes");

const createGrid = (world) => {
    const dimensions = createDimensions(world);

    const drawText = (text, properties, font) =>
        r.DrawTextEx(
            font,
            text,
            properties,
            properties.fontSize,
            2,
            properties.color,
        );

    const drawTile = (x, y, width, height, color) =>
        r.DrawRectangleLines(x, y, width, height, color);

    const drawBackgroundRec = (properties) =>
        r.DrawRectangleRec(properties, properties.color);

    const tile = dimensions.tile;

    return {
        drawGrid: () => {
            drawText("WORDLE", dimensions.title, world.fonts.font3);
            for (let charIndex = 0; charIndex < 5; charIndex++) {
                for (let guessIndex = 0; guessIndex < 6; guessIndex++) {
                    const textLength = r.MeasureText("A", 30);
                    const tileX =
                        tile.startX + charIndex * (tile.width + tile.gapX);
                    const tileY =
                        tile.startY + guessIndex * (tile.height + tile.gapY);

                    const textX = tileX + (tile.width - textLength) / 2;
                    const textY =
                        tileY + (tile.height - dimensions.letter.fontSize) / 2;

                    drawTile(
                        tileX,
                        tileY,
                        tile.width,
                        tile.height,
                        tile.borderColor,
                    );

                    if (
                        guessIndex === world.guesses.length &&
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
                }
            }
        },

        drawSubmittedWord: () => {
            for (
                let rowIndex = 0;
                rowIndex < world.guesses.length;
                rowIndex++
            ) {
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
                            world.matchStatus[rowIndex][colIndex]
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
                        world.guesses[rowIndex][colIndex],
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
