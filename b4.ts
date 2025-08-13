abstract class Person {
    constructor(public name: string) {
        this.name = name;
    }
    displayInfo(): string {
        return this.name;
    }
}
class student extends Person {
    id: string;
    constructor(name: string, id: string) {
        super(name);
        this.id = id;
    }
    displayInfo(): string {
        return `${super.displayInfo()}, ID: ${this.id}`;    
    }
}
class teacher extends Person {
    subject: string;
    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }
    displayInfo(): string {
        return `${super.displayInfo()}, Môn dạy: ${this.subject}`;
    }
}
const student1 = new student("Nguyen Van A", "S001");
const teacher1 = new teacher("Nguyen Van B", "Toán");
console.log(student1.displayInfo());
console.log(teacher1.displayInfo());