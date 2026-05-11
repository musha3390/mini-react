function isEvent(key) {
    return key.startsWith("on");
}

function isProperty(key) {
    return key !== "children";
}

function isGone(prev, next) {
    return key =>  !(key in next);
}

function isNew(prev, next) {
    return key => prev[key] !== next[key];
}

function updateDom(dom, prevProps, nextProps) {

    // Remove old properties
    Object.keys(prevProps)
        .filter(isProperty)
        .filter(isGone(prevProps, nextProps))
        .forEach(name => {
            dom[name] = "";
        });

    // Set new or changed properties
    Object.keys(nextProps)
        .filter(isProperty)
        .filter(isNew(prevProps, nextProps))
        .forEach(name => {
            dom[name] = nextProps[name];
        });
}

export default updateDom;