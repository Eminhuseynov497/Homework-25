function makeMultiplier(factor) {
  return function (num) {
    return num * factor;
  };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double(5));
console.log(triple(5));

function makeCounter(start) {
  let count = start;

  return {
    increment() {
      count++;
    },
    getCount() {
      return count;
    }
  };
}

const counter1 = makeCounter(0);
const counter2 = makeCounter(10);

counter1.increment();
counter1.increment();

counter2.increment();

console.log(counter1.getCount());
console.log(counter2.getCount());