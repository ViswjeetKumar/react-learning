// import { Children } from "react";

function customRender(reactElement, mainContainer) {
    /*
    const element= document.createElement(reactElement.type);
    element.innerText=reactElement.Children;
    element.setAttribute("href",reactElement.props.href);
    element.setAttribute("target",reactElement.props.target);
    mainContainer.appendChild(element);
    */

    const element = document.createElement(reactElement.type);
    element.innerText = reactElement.Children;
    for (let prop in reactElement.props) {
        if (prop === "childern") continue;
        element.setAttribute(prop, reactElement.props[prop]);
    }
    mainContainer.appendChild(element);
}

const reactElement = {
    type: "a",
    props: {
        href: "https://google.com",
        target: "_blank"
    },
    Children: "Click me to visit  google."

}


const mainContainer = document.querySelector("#root");

customRender(reactElement, mainContainer);