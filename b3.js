"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Tên động vật: ${this.name}`);
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        return "Gâu gâu";
    }
}
class Cat extends Animal {
    makeNoise() {
        return "Meo meo";
    }
}
const dog = new Dog("Dog");
const cat = new Cat("Cat");
console.log(dog.makeNoise());
console.log(cat.makeNoise());
