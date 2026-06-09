const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function getEvenNumbers(list) {
  return list.filter((num) => num % 2 === 0);
}

const evenNumbers = getEvenNumbers(numbers);
console.log('Even numbers:', evenNumbers);
