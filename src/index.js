import createElement from "../src/core/createElement.js";
import render from "../src/core/render.js";

const container = document.getElementById("root");

function setCount(){
    count= count+ 1;
}

export function update() {

    const element = createElement(
        "div",
        null,
        createElement("h1", null, `Count: ${count}`),
    );
    render(element, container);
}

update();
  