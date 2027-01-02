const r = require("raylib");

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

module.exports = {
    drawText,
    drawTile,
    drawBackgroundRec,
};
