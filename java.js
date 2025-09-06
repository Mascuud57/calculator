const display=document.getElementById('display');

function appendToDisplay(input) {
    display.value += input;
}


function clearDisplay(){
    display.value =('');
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculator(){
    try {
          let expression = display.value.replace(/%/g, "/100");

        display.value = eval(expression);
    }
    catch (error){
        display.value ='error'
    }
}



let open = true;
function addParenthesis() {
    if (open) {
        display.value += "(";
        open = false;
    } else {
        display.value += ")";
        open = true;
    }
}



