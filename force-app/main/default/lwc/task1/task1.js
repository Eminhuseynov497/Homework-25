console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");

setTimeout(() => {
  console.log("D");
}, 100);

console.log("E");
// A C E B D

console.log("1");

setTimeout(() => {
  console.log("3");
}, 0);

console.log("2");

setTimeout(() => {
  console.log("4");
}, 50);

console.log("5");
// 1 2 5 3 4