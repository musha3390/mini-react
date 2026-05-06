import createDom from "../dom/createDom.js";

function render(element, container){
    const dom = createDom(element);

    element.props.children.map((child) => {
        return render(child, dom);
    })

    container.appendChild(dom);
}

export default render;