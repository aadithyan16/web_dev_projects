const operators = ['+','-','/','*']

const display = document.getElementById("screen")
const buttons = document.querySelectorAll(".btn")

let currentInput = ""
let opFlag = false;

buttons.forEach((button) =>{
    button.addEventListener("click", ()=>{
        value = button.textContent

        if (value === "del"){
            if (currentInput.length !== 1){
                currentInput = currentInput.slice(0,-1)
                display.textContent = currentInput
            } 
            else if(currentInput.length == 1){
                currentInput='0'
                display.textContent = currentInput
            }
        }
        else if(value === "AC"){
                currentInput='0'
                display.textContent = currentInput
        }
        else if(value === "="){
            let result = Number(eval(currentInput).toFixed(4))
            display.textContent = result
            currentInput = "0"
        }
        else{
            if(currentInput === '0'){
                if(operators.includes(value)){
                    currentInput = '0'
                }
                else{
                    currentInput = value
                }
                display.textContent = currentInput;
            }
            else{if (opFlag === false){
                currentInput += value;
                display.textContent = currentInput
                opFlag = operators.includes(value)                
            }
            else if(opFlag === true){
                opFlag = operators.includes(value)
                if (opFlag){                   
                }
                else {
                    currentInput += value;
                    display.textContent = currentInput;
                }
            }
            }
        }
    })
})