abstract class Animal {
    constructor(public name: string) {}

    abstract makeNoise(): string;
    printName(): void {
        console.log(`Tên động vật: ${this.name}`);
    }

}
class Dog extends  Animal {
    constructor(name: string) {
        super(name);
    }
    makeNoise(): string {
        return "Gâu gâu";
    }
}
class Cat extends Animal {
    makeNoise(): string {
        return "Meo meo";
    }
}

const dog = new Dog("Dog");
const cat = new Cat("Cat");
console.log(dog.makeNoise());
console.log(cat.makeNoise());
