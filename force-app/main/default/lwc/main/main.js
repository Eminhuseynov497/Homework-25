import { formatForDropdown, filterByIndustry, MAX_RECORDS } from "./recordUtils.js";

const records = [
  { Id: "1", Name: "A", Industry: "Tech" },
  { Id: "2", Name: "B", Industry: "Finance" },
  { Id: "3", Name: "C", Industry: "Tech" },
  { Id: "4", Name: "D", Industry: "Retail" }
];

console.log(formatForDropdown(records));
console.log(filterByIndustry(records, "Tech"));
console.log(MAX_RECORDS);