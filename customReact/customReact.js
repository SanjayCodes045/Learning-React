
function customElement(reactElement, container){
    // const domElement = document.createElement(reactElement.type);
    // domElement.innerHTML = reactElement.childran;
    // domElement.setAttribute('href', reactElement.props.href);
    // domElement.setAttribute('target', reactElement.props.target);
    // container.appendChild(domElement);

    const domElement = document.createElement(reactElement.type);
    domElement.innerHTML = reactElement.childran;

    for (const prop in reactElement.props) {
        if(prop === 'childran') continue;
        domElement.setAttribute(prop, reactElement.props[prop]);
    }
    container.appendChild(domElement);
}

const reactElement = {
    type: 'a',
    props: {
        href:'https://google.com',
        target:'_blank'
    },
    childran:'click me to visit'
};

const mainContainer = document.querySelector('#root');

customElement(reactElement, mainContainer);

