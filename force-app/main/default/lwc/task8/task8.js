function formatRecord(record) {
  const formattedRevenue = `$${record.revenue.toLocaleString()}`;
  return `Account: ${record.name} | Industry: ${record.industry} | Revenue: ${formattedRevenue}`;
}

const testRecord = {
  name: "Salesforce",
  industry: "Technology",
  revenue: 500000
};

console.log("--- formatRecord ---");
console.log(formatRecord(testRecord));

function greetUser(name = "Guest", role = "Viewer") {
  return `Welcome, ${name}! Your role is: ${role}`;
}

console.log("\n--- greetUser with default params ---");
console.log(greetUser("Orkhan", "Admin"));
console.log(greetUser("Alice"));
console.log(greetUser());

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

console.log("\n--- Class inheritance ---");
const myBike = new Bike(25);
console.log(myBike.describe());

const genericVehicle = new Vehicle();
console.log(genericVehicle.describe());