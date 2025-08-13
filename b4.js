"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    constructor(name) {
        this.name = name;
        this.name = name;
    }
    displayInfo() {
        return this.name;
    }
}
class student extends Person {
    id;
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        return `${super.displayInfo()}, ID: ${this.id}`;
    }
}
class teacher extends Person {
    subject;
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        return `${super.displayInfo()}, Môn dạy: ${this.subject}`;
    }
}
const student1 = new student("Nguyen Van A", "S001");
const teacher1 = new teacher("Nguyen Van B", "Toán");
console.log(student1.displayInfo());
console.log(teacher1.displayInfo());
