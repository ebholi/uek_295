const ms = parseInt(process.argv[2]);
const num1 = parseInt(process.argv[3]);
const num2 = parseInt(process.argv[4]);

async function simulateDelay(ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const result = num1 + num2;
      resolve(result);
    }, ms);
  });
}

async function addAfterDelay(num1, num2, ms) {
  const result = await simulateDelay(ms);
  console.log(`The result is: ${result}`);
}

addAfterDelay(num1, num2, ms);