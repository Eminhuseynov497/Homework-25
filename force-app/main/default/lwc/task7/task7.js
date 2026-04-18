function formatRecord(record) {
  return `Account: ${record.name} | Industry: ${record.industry} | Revenue: $${record.revenue}`;
}

function greetUser(name = "Guest", role = "Viewer") {
  return `Welcome, ${name}! Your role is: ${role}`;
}

class Vehicle {
  describe() {
    return "Vehicle moving";
  }
}

class Bike extends Vehicle {
  constructor(speed) {
    super();
    this.speed = speed;
  }

  describe() {
    return `Bike moving at ${this.speed} km/h`;
  }
}

const bike = new Bike(25);

console.log(formatRecord({
  name: "Salesforce",
  industry: "Technology",
  revenue: "500,000"
}));

console.log(greetUser("Orkhan", "Admin"));

console.log(bike.describe());