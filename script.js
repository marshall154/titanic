const { Engine, Render, Bodies, Body, Composite } = Matter;

// Create engine
const engine = Engine.create();

// Create renderer
const render = Render.create({
    canvas: document.getElementById("myCanvas"),
    engine: engine,
    options: {
        width: 1000,
        height: 700,
        wireframes: false,
        background: "#232e4d"
    }
});

const water = Bodies.rectangle(500, 650, 1000, 100, {
    isStatic: true,
    render: {
        fillStyle: "#1e5b84"
    }
});

const titanic = Bodies.rectangle(400, 550, 250, 100, {
    isStatic: true,
    render: {
        fillStyle: "black"
    }
});

const iceberg = Bodies.rectangle(250, 550, 30, 100, {
    isStatic: true,
    render: {
        fillStyle: "#b9cfdd"
    }
});

const passenger = Bodies.rectangle(500, 150, 20, 60, {
    isStatic: true,
    render: {
        fillStyle: "red"
    }
});

//Lifeboat
const boatColor = "#6c450a";
const bottom = Bodies.rectangle(600, 595, 100, 10, {
    render: { fillStyle: boatColor }
});
const leftSide = Bodies.rectangle(555, 575, 10, 30, {
    render: { fillStyle: boatColor }
});
const rightSide = Bodies.rectangle(645, 575, 10, 30, {
    render: { fillStyle: boatColor }
});
const lifeboat = Body.create({
    parts: [bottom, leftSide, rightSide],
    isStatic: true
});

Composite.add(engine.world, lifeboat);

Composite.add(engine.world, lifeboat);
// Add objects to world
Composite.add(engine.world, [passenger, lifeboat, titanic, iceberg, water]);

// Start rendering
Render.run(render);

// Start physics engine
Engine.run(engine);

function movePassenger() {

}

function moveLifeboat() {

}