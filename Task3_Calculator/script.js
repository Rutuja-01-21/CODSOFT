const expressionDisplay = document.getElementById('expression');
const resultDisplay = document.getElementById('result');
const buttons = document.querySelectorAll('.btn');

let expression = '';
let result = '';

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const number = button.dataset.number;
    const operator = button.dataset.operator;

    if(number !== undefined){
      expression += number;
      updateDisplay();
    }

    if(operator !== undefined){
      if(expression === '' && result === '') return;
      if(expression.endsWith('−') || expression.endsWith('+') || expression.endsWith('×') || expression.endsWith('÷')){
        expression = expression.slice(0,-1);
      }
      expression += operator;
      updateDisplay();
    }

    if(button.id === 'equals'){
      calculate();
    }

    if(button.id === 'clear'){
      expression = '';
      result = '';
      updateDisplay();
    }
  });
});

// Keyboard support
document.addEventListener('keydown', e => {
  const keyMap = {'*':'×','/':'÷','-':'−','+':'+'};
  if(e.key >= '0' && e.key <= '9') expression += e.key;
  else if(e.key === '.' && !expression.endsWith('.')) expression += '.';
  else if(['*','/','-','+'].includes(e.key)){
    let op = keyMap[e.key];
    if(expression.endsWith('−') || expression.endsWith('+') || expression.endsWith('×') || expression.endsWith('÷')){
      expression = expression.slice(0,-1);
    }
    expression += op;
  }
  else if(e.key === 'Enter') calculate();
  else if(e.key === 'Backspace') expression = expression.slice(0,-1);

  updateDisplay();
});

function updateDisplay(){
  expressionDisplay.textContent = expression || '0';
  resultDisplay.textContent = result;
}

function calculate(){
  try{
    let calcExpression = expression.replace(/×/g,'*').replace(/÷/g,'/');
    result = eval(calcExpression);
  } catch {
    result = 'Error';
  }
  updateDisplay();
  expression = '';
}
