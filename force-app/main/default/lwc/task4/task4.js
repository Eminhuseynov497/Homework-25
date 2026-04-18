function checkValue(val) {
  if (val) {
    console.log(`Has value: ${val}`);
  } else {
    console.log("No value");
  }
}

console.log("--- Testing checkValue ---");
checkValue(0);
checkValue("hello");
checkValue("");
checkValue(null);
checkValue(42);
checkValue(undefined);
checkValue("0");
checkValue([]);

function loadData(recordId) {
  if (!recordId) {
    console.log("Invalid or missing recordId");
    return;
  }
  console.log(`Loading data for: ${recordId}`);
}

console.log("\n--- Testing loadData (guard clause) ---");
loadData(null);
loadData(undefined);
loadData("");
loadData(0);
loadData("003abc");
loadData(123);