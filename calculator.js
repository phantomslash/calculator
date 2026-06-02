const buttons = ["C",1,2,"*",3,4,5,"/",6,7,8,"+",9,,0,"+","-","=","."];

let currentInput = "";
const display = document.getElementById("display-value");
const container = document.getElementById("buttons-container");


buttons.forEach(value => {
    const button = document.createElement("button");

    button.classList.add("button");
    button.textContent = value;

    button.onclick = () => handleClick(value);

    container.appendChild(button);
});

function handleClick(value) {

    if (value === "C") {
        currentInput = "";

    } else if (value === "=") {
        try {
            currentInput = eval(currentInput).toString();
        } catch {
            currentInput = "Error";
        }

    } else {
        currentInput += value;
    }

    display.textContent = currentInput;
}