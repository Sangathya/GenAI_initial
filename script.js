const numberInput = document.getElementById('numberInput');
const submitButton = document.getElementById('submitButton');
const resultElement = document.getElementById('result');

function isOdd(number) {
  return number % 2 !== 0;
}

function showResult(message, isOddNumber) {
  resultElement.textContent = message;
  resultElement.classList.remove('hidden', 'success', 'error');
  resultElement.classList.add(isOddNumber ? 'success' : 'error', 'blink');

  if (isOddNumber) {
    resultElement.style.borderColor = '#22c55e';
  } else {
    resultElement.style.borderColor = '#ef4444';
  }
}

function handleSubmit() {
  const value = numberInput.value.trim();
  const parsed = Number(value);

  if (value === '' || Number.isNaN(parsed)) {
    showResult('Please enter a valid number.', false);
    return;
  }

  const odd = isOdd(parsed);
  const message = odd
    ? `${parsed} is odd.`
    : `${parsed} is even.`;

  showResult(message, odd);
}

submitButton.addEventListener('click', handleSubmit);
numberInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    handleSubmit();
  }
});
