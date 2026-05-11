import reconcile from "./reconsile.js";

let oldRootFiber = null;

function render(element, container) {
    reconcile(container, oldRootFiber, element);
    oldRootFiber = element;
    console.log(element);
}

export default render;