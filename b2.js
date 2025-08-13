"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    speed;
    id;
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    getSpeed() {
        return this.speed;
    }
    slowDown() {
        this.speed -= 5;
    }
    speedUp() {
        this.speed += 5;
    }
    showSpeed() {
        return `Tốc độ hiện tại của xe ${this.name} là ${this.speed} km/h.`;
    }
}
class bycicle extends Vehicle {
    gear;
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        return `Xe đạp ${this.name} có tốc độ ${this.speed} km/h, ID: ${this.id}, số bánh răng: ${this.gear}.`;
    }
}
const bike = new bycicle("Xe may", 20, "B001", 5);
console.log(bike.showInfo());
console.log(bike.showSpeed());
bike.speedUp();
console.log(bike.showSpeed());
bike.slowDown();
console.log(bike.showSpeed());
