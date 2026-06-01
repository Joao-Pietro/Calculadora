const display = document.getElementById('display');
let currentValue = '0';
let previousValue = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentValue;
}

function appendDigit(digit) {
  if (shouldResetDisplay || currentValue === '0') {
    currentValue = digit;
    shouldResetDisplay = false;
  } else {
    currentValue += digit;
  }
}

function appendDecimal() {
  if (shouldResetDisplay) {
    currentValue = '0.';
    shouldResetDisplay = false;
    return;
  }
  if (!currentValue.includes('.')) {
    currentValue += '.';
  }
}

function resetCalculator() {
  currentValue = '0';
  previousValue = null;
  operator = null;
  shouldResetDisplay = false;
}

function toggleSign() {
  if (currentValue === '0') return;
  currentValue = currentValue.startsWith('-') ? currentValue.slice(1) : `-${currentValue}`;
}

function applyPercent() {
  const value = parseFloat(currentValue);
  currentValue = String(value / 100);
}

function setOperator(nextOperator) {
  if (operator && !shouldResetDisplay) {
    calculate();
  }
  previousValue = currentValue;
  operator = nextOperator;
  shouldResetDisplay = true;
}

function calculate() {
  if (!operator || previousValue === null) return;
  const previous = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  let result = 0;

  switch (operator) {
    case '+':
      result = previous + current;
      break;
    case '-':
      result = previous - current;
      break;
    case '*':
      result = previous * current;
      break;
    case '/':
      result = current === 0 ? 'Erro' : previous / current;
      break;
    default:
      return;
  }

  currentValue = String(result).slice(0, 15);
  operator = null;
  previousValue = null;
  shouldResetDisplay = true;
}

const buttons = document.querySelectorAll('.button');
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    const value = button.textContent;

    switch (action) {
      case 'digit':
        appendDigit(value);
        break;
      case 'decimal':
        appendDecimal();
        break;
      case 'clear':
        resetCalculator();
        break;
      case 'toggle-sign':
        toggleSign();
        break;
      case 'percent':
        applyPercent();
        break;
      case 'operator':
        setOperator(value);
        break;
      case 'equals':
        calculate();
        break;
    }

    updateDisplay();
  });
});

updateDisplay();
