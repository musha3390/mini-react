function createDom(fiber){
    const dom = fiber.type==="TEXT_ELEMENT" ? 
        document.createTextNode(""): 
        document.createElement(fiber.type);

    Object.keys(fiber.props).
    filter((key)=> key!=="children").
    forEach((name) => {
        dom[name] = fiber.props[name];
    });

    return dom;
}

export default createDom;