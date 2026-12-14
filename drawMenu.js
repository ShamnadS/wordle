const r = require("raylib");

function drawMenu() {
    r.DrawText("WORDLE", 100, 100, 90, { r: 212, g: 119, b: 139, a: 255 });
    r.DrawText("Press ENTER to start.", 60, 500, 40, { r: 117, g: 70, b: 83, a: 255 });
}


function createGameField(world) {

    r.DrawText("WORDLE", 230, 10, 30, { r: 212, g: 119, b: 139, a: 255 });
    for (let rowIndex = 0; rowIndex < 5; rowIndex++) {
        for (let colIndex = 0; colIndex < 6; colIndex++) {

            const textLength = r.MeasureText("A", 30);
            const tileX = 152 + (rowIndex * 60);
            const tileY = 50 + (colIndex * 60);
            const textX = tileX + (55 - textLength) / 2;
            const textY = tileY + (55 - 30) / 2;

            r.DrawRectangleLines(tileX, tileY, 55, 55, r.GRAY);

            if (colIndex === world.guesses.length && rowIndex < world.currentGuess.length) {
                r.DrawText(world.currentGuess[rowIndex], textX, textY, 30, r.GRAY);
            }
        }
    }
}


const displaySubmittedWord = (world) => {

    const pallete = {
        0: r.DARKGRAY,
        1: r.YELLOW,
        2: r.GREEN,
    }

    for (let i = 0; i < world.guesses.length; i++) {
        for (let j = 0; j < 5; j++) {
            const textLength = r.MeasureText("A", 30);
            const tileX = 152 + (j * 60);
            const tileY = 50 + (i * 60);
            const textX = tileX + (55 - textLength) / 2;
            const textY = tileY + (55 - 30) / 2;
            const color = pallete[world.matchStatus[i][j] % 3];
            r.DrawRectangle(tileX, tileY, 55, 55, color);
            r.DrawText(world.guesses[i][j], textX, textY, 30, r.GRAY);
        }
    }
};



const provideMenu = (world) => {
    const textLength = r.MeasureText("The mystery remains unsolved!", 40);
    r.DrawRectangleRounded({ x: 44, y: 144, width: textLength * 0.8, height: 40 }, 10, 10, { r: 212, g: 119, b: 139, a: 255 });
    r.DrawRectangleRec({ x: 5, y: 455, width: 590, height: 150 }, { r: 212, g: 119, b: 139, a: 255 });
    r.DrawText("The mystery remains unsolved!", 54, 150, 30, r.WHITE);
    r.DrawText("press SPACE to get next word", 10, 500, 20, r.WHITE);
    r.DrawText("press ESC to exit", 400, 500, 20, r.WHITE);
    r.DrawText("press R to retry", 200, 550, 20, r.WHITE);
};


const provideWinMenu = (world) => {

    const textLength = r.MeasureText("MYSTERY SOLVED", 50);
    r.DrawRectangleRounded({ x: 64, y: 144, width: textLength + 10, height: 50 }, 0.2, 10, { r: 212, g: 119, b: 139, a: 255 });
    r.DrawRectangleRec({ x: 5, y: 455, width: 590, height: 150 }, { r: 212, g: 119, b: 139, a: 255 });
    r.DrawText(`you found the correct one "${world.selectedWord}"`, 30, 70, 30, r.GRAY);
    r.DrawText("MYSTERY SOLVED", 70, 150, 50, r.WHITE);
    r.DrawText("press SPACE to get next word", 10, 500, 20, r.WHITE);
    r.DrawText("press ESC to exit", 400, 500, 20, r.WHITE);
};

module.exports = {
    provideWinMenu,
    provideMenu,
    displaySubmittedWord,
    createGameField,
    drawMenu,
};
