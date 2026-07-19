// import reconcile from './reconsile.js';
import createDom from '../dom/createDom.js';
// import { Children } from 'react';
import { setCurrentComponent } from '../../currentComponet.js';
import createElement from './createElement.js';

let oldRootFiber = null;

// function render(element, container) {
//     reconcile(container, oldRootFiber, element);
//     oldRootFiber = element;
//     console.log(element);
// }

// export default render;

function render(root, element) {
    console.log("render: ", root);
  const fiber = {
    type: 'Root',
    props: {
      children: [element],
    },

    dom: root,

    parent: null,
    child: null,
    sibling: null,

    hooks: null,
    hookIndex: undefined,
  };

  let currentFiber = fiber;

  while (currentFiber) {
    if (typeof currentFiber.type == 'function') {
        processFunctionComponent(currentFiber);
        console.log("Function Component", currentFiber);
    } else {

        processHostComponent(currentFiber);
        console.log("host Component", currentFiber);
    }

    if (currentFiber.child) {
      currentFiber = currentFiber.child;
      continue;
    }

    let temp = currentFiber;

    while (temp) {
      let temp2 = currentFiber.parent;

      while(typeof currentFiber.type!= 'function' && temp2){

        if(typeof temp2.type!= 'function'){
             temp2.dom?.appendChild(currentFiber.dom)
            break;
        }
        temp2 = temp2.parent;

      }

      if (temp.sibling) {
        currentFiber = temp.sibling;
        break;
      }

      temp = temp.parent;
      currentFiber = temp;
    }
  }
}



function processFunctionComponent(fiber){
    setCurrentComponent(fiber);
    const children = [fiber.type(fiber.props)];
    reconsile(fiber, children);
}

function processHostComponent(fiber) {
  if (!fiber.dom) {
    fiber.dom = createDom(fiber);
  }
  const element = fiber.props?.children;
  console.log("chid: ", element)
  reconsile(fiber, element);
}

function reconsile(fiber, element){
    let previousFiber = null ;
    for(let i = 0; i<element?.length; i++){
       const newFiber = {
        type: element[i].type,
        props: element[i].props,

        dom: null,

        parent: fiber,
        child: null,
        sibling: null,

        hooks: typeof element[i].type == 'function'? []: null,
        hookIndex: typeof element[i].type == 'function'? 0 : undefined,
       }
       
       if(i==0){
          fiber.child = newFiber;
       }
       else{
          previousFiber.sibling = newFiber;
       }
       previousFiber = newFiber;
    }
}

export default render;
