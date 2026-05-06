import createElement from "../src/core/createElement.js";

const element = createElement("div", null, 
    createElement("div", { id: "right" }, 
        createElement("h1", null, "mushahid raza"),
        createElement("p", null, "hi am going to replicate the react vertual dom to create the mini react frame work")
    ),
    createElement("div", {id: "right"}, 
        createElement("p",{id: "intro"}, "by the way i am mushahid a softwere engineer and you already know what am i building smillie"),
    )
);

console.log("virtual dom", element);