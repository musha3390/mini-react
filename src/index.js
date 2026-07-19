import createElement from "../src/core/createElement.js";
import render from "../src/core/render.js";
import Button from "../components/button.js";

const container = document.getElementById("root");
console.log("root:", container)
let count = 0;
function setCount(){
    count= count+ 1;
}



export function update() {


    return createElement(
        "div",
        {style:"background-color: blue; padding: 20px 20px"},
        createElement("h1", null, `Count: ${count}`),
        createElement(Button,{style: "padding: 10px 20px; background-color: blue; color: white; border-radius: 5px; font-size: 18px"}),
    );
}
render(container, createElement(update));
  