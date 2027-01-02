const sketch = require("./render");

const loop = (world) => {
    while (sketch.running(world)) {
        sketch.update(world);
        sketch.draw(world);
    }
};

const main = ([theme = "dark"]) => {
    const world = sketch.setup(theme);
    loop(world);
    sketch.teardown(world);
};
main(process.argv.slice(2));
