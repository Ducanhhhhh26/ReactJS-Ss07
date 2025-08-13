class Employee {
  constructor(
    public name: string,
    protected company: string,
    private phone: number
  ) {
    this.name = name;
    this.company = company;
    this.phone = phone;
  }

  getInfo(): string {
    return `Tên: ${this.name}, Công ty: ${this.company}, Số điện thoại: ${this.phone}`;
  }

}
class Manager extends Employee {
    private temSize: number;
    constructor(name: string, company: string, phone: number, temSize: number) {
        super(name, company, phone);
        this.temSize = temSize;
    }
    getInfo(): string {
        return `${super.getInfo()}, Số lượng nhân viên: ${this.temSize}`;
    }
}
const manager = new Manager("Nguyen Van A", "ABC Corp", 123456789, 10);
console.log(manager.getInfo());
const employee = new Employee("Nguyen Van B", "XYZ Corp", 987654321);
console.log(employee.getInfo());