const sketch = require("./render");

const loop = (world) => {
    while (sketch.running(world)) {
        sketch.update(world);
        sketch.draw(world);
    }
};

const main = () => {
    const world = sketch.setup();
    loop(world);
    sketch.teardown(world);
};

main();
