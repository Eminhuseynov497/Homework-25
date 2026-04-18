const timer = {
  seconds: 0,

  start() {
    setInterval(() => {
      this.seconds++;
      console.log(this.seconds);
    }, 1000);
  }
};

const timer2 = {
  seconds: 0,

  start() {
    setInterval(function () {
      this.seconds++;
      console.log(this.seconds);
    }, 1000);
  }
};

class Component {
  constructor(name) {
    this.name = name;
  }

  delayedGreet() {
    setTimeout(() => {
      console.log(`Hello from ${this.name}`);
    }, 500);
  }
}

const c = new Component("Salesforce");
c.delayedGreet();