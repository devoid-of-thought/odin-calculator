function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "ERROR";
    }
    return a / b;
}

let a = 0;
let b = 0;
let operator = "";
let globalWidth = 600;
let globalHeight = 700;
let result = 0;
let shouldResetScreen = false;

function operate(a,operator,b) {
    switch(operator){
        case "+":{
            return add(a,b);
        }
        case "-":{
            return subtract(a,b);
        }
        case "*":{
            return multiply(a,b);
        }
        case "/":{
            return divide(a,b);
        }
    }
}

let body = document.querySelector("body");
body.style.display = "flex";
body.style.flexDirection = "column";
body.style.alignItems = "center";
body.style.justifyContent = "center";
body.style.height = "100vh";
body.style.margin = "0";
body.style.fontFamily = "'Ruge Boogie', cursive";
body.style.backgroundColor = "#EBF4DD";


let title = document.createElement("p");
title.innerText = "Calculator";
title.style.fontSize = "48px";  
title.style.margin = "0px";
body.appendChild(title);

let calculator = document.createElement("div");
calculator.style.display = "flex";
calculator.style.width = globalWidth + "px";
calculator.style.height = globalHeight + "px";
calculator.style.flexDirection = "column";
calculator.style.alignItems = "center";
calculator.style.justifyContent = "center";
calculator.style.border = "2px solid black";
calculator.style.borderRadius = "10px";
calculator.style.backgroundColor = "#5A7863";


let display = document.createElement("div")
display.style.width = (globalWidth - 50) + "px";
display.style.height = "100px";
display.style.border = "2px solid gray";
display.style.fontSize = "48px";
display.style.display = "flex";
display.style.alignItems = "center";
display.style.justifyContent = "flex-end";
display.style.marginBottom = "15px";
display.style.marginTop = "20px";
display.style.paddingRight = "10px";
display.innerText = "0";
display.style.backgroundColor = "white";
display.style.borderRadius = "5px";


calculator.appendChild(display);

let button_container = document.createElement("div");
button_container.style.display = "flex";
button_container.style.flexDirection = "column";
button_container.style.alignItems = "center";
button_container.style.justifyContent = "center";
button_container.style.width = (globalWidth - 20) + "px";
button_container.style.marginBottom = "20px";


let plus_button = document.createElement("button");
plus_button.innerText = "+";
let minus_button = document.createElement("button");
minus_button.innerText = "-";
let divide_button = document.createElement("button");
divide_button.innerText = "/";
let multiply_button = document.createElement("button");
multiply_button.innerText = "*";
let equals_button = document.createElement("button");
equals_button.innerText = "="
let clear_button = document.createElement("button");
clear_button.innerText = "C";
let delete_button = document.createElement("button");
delete_button.innerText = "DEL";
let percent_button = document.createElement("button");
percent_button.innerText = "%";
let dot_button = document.createElement("button");
dot_button.innerText = ".";
let sqrt_button = document.createElement("button");
sqrt_button.innerText = "√";
let zero_button = document.createElement("button");
zero_button.innerText = "0";
let one_button = document.createElement("button");
one_button.innerText = "1";
let two_button = document.createElement("button");
two_button.innerText = "2";
let three_button = document.createElement("button");
three_button.innerText = "3";
let four_button = document.createElement("button");
four_button.innerText = "4";
let five_button = document.createElement("button");
five_button.innerText = "5";
let six_button = document.createElement("button");
six_button.innerText = "6";
let seven_button = document.createElement("button");
seven_button.innerText = "7";
let eight_button = document.createElement("button");
eight_button.innerText = "8";
let nine_button = document.createElement("button");
nine_button.innerText = "9";


let number_buttons = [zero_button,one_button,two_button,three_button,four_button,five_button,six_button,seven_button,eight_button,nine_button];
for (let i = 0; i < number_buttons.length; i++) {
    let button = number_buttons[i];
    button.addEventListener("click", function() {
        if (display.innerText === "ERROR") return;
        if (display.innerText === "0" || shouldResetScreen) {
            display.innerText = button.innerText;
            shouldResetScreen = false;
        } else {
            display.innerText += button.innerText;
        }
    });
}
let operator_buttons = [plus_button,minus_button,multiply_button,divide_button];
for (let i = 0; i < operator_buttons.length; i++) {
        let button = operator_buttons[i];
        button.addEventListener("click", function() {
            if (operator !== "" && !shouldResetScreen) {
                let currentNumber = parseFloat(display.innerText);
                result = operate(a, operator, currentNumber);
                display.innerText = result;
                a = result;
            } else {
                a = parseFloat(display.innerText);
            }
            operator = button.innerText;
            shouldResetScreen = true;
        });
}
equals_button.addEventListener("click",function() {
    if (operator === "") return;
    b = parseFloat(display.innerText);
    result = operate(a,operator,b);
    display.innerText = result;
});
clear_button.addEventListener("click",function() {
    a = 0;
    b = 0;
    operator = "";
    result = 0;
    display.innerText = "0";
});
delete_button.addEventListener("click",function() {
    let currentText = display.innerText;
    if (currentText.length > 1) {
        display.innerText = currentText.slice(0, -1);
    } else {
        display.innerText = "0";        
    }
});
dot_button.addEventListener("click",function() {
    let currentText = display.innerText;
    if (!currentText.includes(".")) {
        display.innerText += ".";
    }
});
percent_button.addEventListener("click",function() {
    let currentValue = parseFloat(display.innerText);
    currentValue = currentValue / 100;
    display.innerText = currentValue;
});
sqrt_button.addEventListener("click",function() {
    let currentValue = parseFloat(display.innerText);
    if (currentValue >= 0) {
        currentValue = Math.sqrt(currentValue);
        display.innerText = currentValue;
    } else {
        display.innerText = "ERROR";
    }
});                            

let layout = [[clear_button,delete_button,percent_button,divide_button],[seven_button,eight_button,nine_button,multiply_button],[four_button,five_button,six_button,minus_button],[one_button,two_button,three_button,plus_button],[sqrt_button,zero_button,dot_button,equals_button    ]];



for (let i = 0; i < layout.length; i++) {
    let row = document.createElement("div");
    row.style.display = "flex";
    row.style.justifyContent = "center";
    for (let j = 0; j < layout[i].length; j++) {
        let button = layout[i][j];
        button.style.width = ((globalWidth - 20) / 4 - 10) + "px";
        button.style.height = ((globalHeight - 200) / 5 + "px");
        button.style.fontSize = "40px";
        button.style.fontFamily = "'Ruge Boogie', cursive";
        button.style.margin = "5px";
        button.style.borderRadius = "5px";
        button.style.cursor = "pointer";
        button.style.backgroundColor = "#c5e9bfff";
        button.style.boxShadow = "2px 2px 5px rgba(0, 0, 0, 0.2)";
        
        row.appendChild(button);
    }
    button_container.appendChild(row);
}

document.addEventListener("keydown", function(event) {
    let key = event.key;
    let button_map = {
        "0": zero_button,
        "1": one_button,
        "2": two_button,
        "3": three_button,
        "4": four_button,
        "5": five_button,
        "6": six_button,
        "7": seven_button,
        "8": eight_button,
        "9": nine_button,
        "+": plus_button,
        "-": minus_button,
        "*": multiply_button,
        "/": divide_button,
        "=": equals_button,
        "Enter": equals_button,
        "c": clear_button,
        "C": clear_button,
        "Backspace": delete_button,
        "Delete": delete_button,
        ".": dot_button,
        "%": percent_button,
        "r": sqrt_button,
        "R": sqrt_button
    };
    if (key in button_map) {
        button_map[key].click();
    }
});
calculator.appendChild(button_container);
body.appendChild(calculator);



