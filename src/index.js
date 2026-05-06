import createElement from "./core/createElement.js";
import render from "./core/render.js";


const body = document.getElementById("root");
const element = createElement("div", null,
    createElement("div", { id: "left"},
        createElement("h1", null, "mushahid raza"),
        createElement("p", null, "hi am going to replicate the react virtual dom to create the mini react frame work")
    ),
    createElement("div", { id: "right" },
        createElement("p", { id: "intro" }, "by the way i am mushahid a softwere engineer and you already know what am i building smillie"),
    ),
    "jhjsdhcjsdcb"
);

render(element, body);

console.log("virtual dom", element);