import createDom from "../dom/createDom.js";
import updateDom from "../dom/updateDom.js";
let count = 0 
function reconcile(parentDom, oldFiber, newFiber) {

    // 1. ADD NEW NODE
    if(!oldFiber) {
        const dom = createDom(newFiber);

        newFiber.dom = dom;

        parentDom.appendChild(dom);
        newFiber.props.children.forEach(child => {
            reconcile(dom, null, child);
        });
        return;
    }

    // 2. REMOVE NODE
    if (!newFiber) {
        parentDom.removeChild(oldFiber.dom);
        return;
    }

    // 3. REPLACE NODE
    if (oldFiber.type !== newFiber.type) {

        const dom = createDom(newFiber);

        newFiber.dom = dom;

        parentDom.replaceChild(dom, oldFiber.dom);

        newFiber.props.children.forEach(child => {
            reconcile(dom, null, child);
        });

        return;
    }

    // 4. UPDATE EXISTING NODE
    const dom = (newFiber.dom = oldFiber.dom);

    updateDom(dom, oldFiber.props, newFiber.props);
               
    const oldChildren = oldFiber.props.children;
    const newChildren = newFiber.props.children;

    const max = Math.max(oldChildren.length, newChildren.length);

    for (let i = 0; i < max; i++) {
        reconcile(
            dom,
            oldChildren[i],
            newChildren[i]
        );
    }
}

export default reconcile;