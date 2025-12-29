const parent = React.createElement(
    "div",
    { id: "parent"},
    React.createElement(
        "div",
        { id:"child"},
        React.createElement("h1",{},"I am H1 tag")
    )
) 

const heading = React.createElement("h1",  {}, "hello");
const root = ReactDOM.createRoot(document.getElementById('root'));
console.log(heading); //Object 

root.render(parent);  