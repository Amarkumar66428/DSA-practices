function primeNumberInRange(a, b) {
  let result = [];
  for (let i = a; i <= b; i++) {
    let isPrime = true;
    for (let j = 2; j <= Math.floor(i / 2); j++) {
      if (i % j === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) result.push(i);
  }

  return result;
}

console.log(primeNumberInRange(4, 9));
