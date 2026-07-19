import createElement from "../src/core/createElement.js";

function Button({style}){
    return createElement("button", {style: `${style}`}, "click me");
}

export default Button;