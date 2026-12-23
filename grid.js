const r = require("raylib");

const createDimensions = (world) => ({
    title: {
        x: world.screenWidth * 0.383,
        y: world.screenHeight * 0.017,
        fontSize: world.screenHeight * 0.05,
        color: { r: 212, g: 119, b: 139, a: 255 }
    },

    tile: {
        startX: world.screenWidth * 0.253,
        startY: world.screenHeight * 0.083,
        width: world.screenWidth * 0.092,
        height: world.screenHeight * 0.092,
        gapX: world.screenWidth * 0.0083,
        gapY: world.screenHeight * 0.0083,
        borderColor: r.GRAY
    },

    letter: {
        fontSize: world.screenHeight * 0.05,
        color: r.GRAY
    },

    feedbackColors: {
        0: r.DARKGRAY,
        1: r.YELLOW,
        2: r.GREEN
    }
});


const createGrid = (world) => {
    const dimensions = createDimensions(world);

    const drawText = function (text, properties) {
        r.DrawText(text, properties.x, properties.y, properties.fontSize, properties.color);
    }

    const drawTile = function (x, y, width, height, color) {
        r.DrawRectangleLines(x, y, width, height, color);
    }

    const drawBackgroundRec = function (properties) {
        r.DrawRectangleRec(properties, properties.color);
    }

    const tile = dimensions.tile;

    return {
        drawGrid: function () {

            drawText("WORDLE", dimensions.title);
            for (let rowIndex = 0; rowIndex < 5; rowIndex++) {
                for (let colIndex = 0; colIndex < 6; colIndex++) {

                    const textLength = r.MeasureText("A", 30);
                    const tileX = tile.startX + rowIndex * (tile.width + tile.gapX);
                    const tileY = tile.startY + colIndex * (tile.height + tile.gapY);

                    const textX = tileX + (tile.width - textLength) / 2;
                    const textY = tileY + (tile.height - dimensions.letter.fontSize) / 2;

                    drawTile(tileX, tileY, tile.width, tile.height, tile.borderColor);

                    if (colIndex === world.guesses.length && rowIndex < world.currentGuess.length) {
                        r.DrawText(
                            world.currentGuess[rowIndex],
                            textX, textY,
                            dimensions.letter.fontSize,
                            dimensions.letter.color
                        )
                    }
                }

            }
        },

        drawSubmittedWord: function () {
            const colors = {
                0: r.DARKGRAY,
                1: r.YELLOW,
                2: r.GREEN,
            }

            for (let rowIndex = 0; rowIndex < world.guesses.length; rowIndex++) {
                for (let colIndex = 0; colIndex < 5; colIndex++) {

                    const tileX = tile.startX + colIndex * (tile.width + tile.gapX);
                    const tileY = tile.startY + rowIndex * (tile.height + tile.gapY);

                    const textLength = r.MeasureText("A", dimensions.letter.fontSize);
                    const textX = tileX + (tile.width - textLength) / 2;
                    const textY = tileY + (tile.height - dimensions.letter.fontSize) / 2;

                    const color = colors[world.matchStatus[rowIndex][colIndex]];

                    drawBackgroundRec({ x: tileX, y: tileY, width: tile.width, height: tile.height, color });

                    r.DrawText(world.guesses[rowIndex][colIndex], textX, textY, dimensions.letter.fontSize, dimensions.letter.color);
                }
            }
        },
    }
}

module.exports = {
    createGrid,
}