console.log(9 * "3");
console.log(9 + "3");
console.log(false == "");
console.log(false == "0");
console.log("" == "0");
console.log([0] == 0);

console.log(9 * "3" === 27);
console.log(9 + "3" === "93");
console.log(false === "");
console.log(false === "0");
console.log("" === "0");

console.log([0][0] === 0);

function isEqual(a, b) {
  return a === b;
}

console.log(isEqual(1, 1));
console.log(isEqual(1, "1"));
console.log(isEqual(false, 0));
console.log(isEqual("test", "test"));