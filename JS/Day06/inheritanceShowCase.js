function Individual(fullName, years) {
  this.fullName = fullName;
  this.years = years;
}
Individual.prototype.greet = function() {
  console.log(`Hello, I'm ${this.fullName}`);
};

function Learner(fullName, years, level) {
  Individual.call(this, fullName, years);
  this.level = level;
}
Learner.prototype = Object.create(Individual.prototype);
Learner.prototype.constructor = Learner;
Learner.prototype.learn = function() {
  console.log(`${this.fullName} is studying in ${this.level}`);
};
let student = new Learner("Zaher", 24, "3rd Year");
student.greet();
student.learn();
console.log(student instanceof Learner);
console.log(student instanceof Individual);