//keep the state of calculator

const calculator={
    displayValue:'0',
    firstOperand: null,
    SecondOperand: false,
    operator: null
}
//update screen

function updateDisplay(){
    const screen=document.querySelector('#screen');
    screen.value=calculator.displayValue
}
updateDisplay();

//input digits

function inputDigit(digit){
const {displayValue,SecondOperand}=calculator;

if(SecondOperand ===true){
    calculator.displayValue=digit;
        calculator.SecondOperand = false;
}
else
{
    calculator.displayValue= displayValue==='0' ? digit:displayValue+digit;
}
}

//decimal

function inputDecimal(dot){
    if(calculator.SecondOperand=== true){
        calculator.displayValue='0.';
        calculator.SecondOperand=false;
        return
    }
    if(!calculator.displayValue.includes(dot)){
        calculator.displayValue += dot;
    }

}

// handle operations

 function handleOperator(nextOperator){
    const {firstOperand,displayValue,operator} = calculator
    const inputValue= parseFloat(displayValue);
    
    if(operator&&calculator.SecondOperand){
        calculator.operator= nextOperator;
        return;
    }
    if(firstOperand=== null && !isNaN(inputValue)){
        calculator.firstOperand=inputValue;
        
    }else if (operator){
        const result= calculate(firstOperand,inputValue,operator);
        calculator.displayValue=`${parseFloat(result.toFixed(7))}`
        calculator.firstOperand=result;
    }
    calculator.SecondOperand=true;
    calculator.operator=nextOperator;
 }
//math engine

function calculate(firstOperand,secondOperand, operator){
    if(operator ==='+'){
        return firstOperand + secondOperand
    }else if(operator ==='-'){
        return firstOperand - secondOperand
    }else if(operator ==='*'){
        return firstOperand * secondOperand
    }else if(operator ==='/'){
        return firstOperand / secondOperand 
    }
    return secondOperand;
}
//reset
function resetCalculator(){
    calculator.displayValue='0';
    calculator.firstOperand=null;
    calculator.secondOperand=false;
    calculator.operator=null;

}
//Handle key presses
const keys = document.querySelector('.calculator-keys');
keys.addEventListener('click',(event)=>{
    const {target} =event

    //checking it is button or not
if(!target.matches('button')){
    return;
}
    if(target.classList.contains('operator')){
        handleOperator(target.value);
        updateDisplay();
        return;
    }
    if(target.classList.contains('decimal')){
        inputDecimal(target.value);
        updateDisplay();
        return;
    }
    if(target.classList.contains('all-clear')){
        resetCalculator(target.value);
        updateDisplay();
        return;
    }
     if(target.classList.contains('equal-sign')){
        handleOperator(target.value);
        updateDisplay();
        return;
    }
    inputDigit(target.value);
    updateDisplay();

})