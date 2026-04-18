const account = {
  name: "Salesforce",
  type: "Technology",
  revenue: 500000
};

account = { name: "ABB" };

account.revenue = 750000;
console.log(account.revenue);

account.region = "EMEA";
console.log(account);

const value = 10;
value = 20;