"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    company;
    phone;
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    getInfo() {
        return `Tên: ${this.name}, Công ty: ${this.company}, Số điện thoại: ${this.phone}`;
    }
}
class Manager extends Employee {
    temSize;
    constructor(name, company, phone, temSize) {
        super(name, company, phone);
        this.temSize = temSize;
    }
    getInfo() {
        return `${super.getInfo()}, Số lượng nhân viên: ${this.temSize}`;
    }
}
const manager = new Manager("Nguyen Van A", "ABC Corp", 123456789, 10);
console.log(manager.getInfo());
const employee = new Employee("Nguyen Van B", "XYZ Corp", 987654321);
console.log(employee.getInfo());
