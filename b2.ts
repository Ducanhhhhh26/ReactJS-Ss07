class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: string; 
    constructor(name: string, speed: number, id: string) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }

    getSpeed(): number {
        return this.speed;
    }
    slowDown(){
        this.speed -= 5;
    
    }
    speedUp(){
        this.speed += 5;
    }
    showSpeed(): string {
        return `Tốc độ hiện tại của xe ${this.name} là ${this.speed} km/h.`;
    }

}
class bycicle extends Vehicle {
    private gear: number;
    constructor(name: string, speed: number, id: string, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo(): string {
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