const animal = {
  eats: true,
  walk() {
    console.log(`${this.name} is walking`);
  }
};

const rabbit = Object.create(animal);
rabbit.name = "Rabbit";
rabbit.jumps = true;

console.log(rabbit.eats);
rabbit.walk();

function Animal(name) 
{
  this.name = name;
}
Animal.prototype.speak = function () 
{
  console.log(`${this.name} makes a sound`);
};

const dog = new Animal("Dog");
dog.speak();

console.log(dog.__proto__ === Animal.prototype);
console.log(Object.getPrototypeOf(dog) === Animal.prototype);
function Puppy(name, breed) 
{
  Animal.call(this, name);
  this.breed = breed;
}

Puppy.prototype = Object.create(Animal.prototype);
Puppy.prototype.constructor = Puppy;

Puppy.prototype.fetch = function ()
 {
  console.log(`${this.name} fetches the ball`);
};

const puppy = new Puppy("Rex", "Labrador");
puppy.speak();
puppy.fetch();
console.log(puppy.__proto__ === Puppy.prototype);
console.log(puppy.__proto__.__proto__ === Animal.prototype);

class Vehicle {
  constructor(brand) 
  {
    this.brand = brand;
  }
  honk() {
    console.log(`${this.brand} honks`);
  }
}

class Car extends Vehicle {
  constructor(brand, model) {
    super(brand);
    this.model = model;
  }
  honk() {
    super.honk();
    console.log(`${this.brand} ${this.model} says beep-beep`);
  }
}

const myCar = new Car("Toyota", "Corolla");
myCar.honk();

module.exports = { animal, rabbit, Animal, Puppy, Vehicle, Car };
