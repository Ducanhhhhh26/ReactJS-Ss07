class Account {
    public accountNumber:string
    protected balance:number;
    protected history:string[]=[];
    constructor(accountNumber:string,balance:number){
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
    getBalance(){
        return this.balance;
    }
    deposit(amount:number):void{
      if (amount <= 0) {
            console.log("Số tiền nạp phải là số dương.");
            return;
        }
        if (this.balance >= amount) {
            this.balance -= amount;
            this.history.push(`Nạp ${amount}VND vào lúc ${new Date().toLocaleString()}`);
            console.log(`Nạp tiền thành công, số dư mới là ${this.balance}VND`);
        } else {
            console.log("Số tiền trong tài khoản không đủ");
        }
    }
    withdraw(amount:number):void{
        if(this.balance>=amount){
            this.balance-=amount;
            this.history.push(`Rút ${amount}VND vào lúc ${new Date().toLocaleString()}`);
            console.log(`Rut tien thanh cong, so tien trong tai khoan la ${this.balance}VND`);
            
        }else{
            console.log("So tien trong tai khoan khong du");
    }
    }

   showHistory(): void {
        console.log(`\n--- Lịch sử giao dịch cho tài khoản ${this.accountNumber} ---`);
        this.history.forEach(transaction => {
            console.log(`- ${transaction}`);
        });
        console.log("----------------------------------------");
    }
}
const user1 = new Account('1',1000000);
user1.deposit(500000);
user1.withdraw(200000);
user1.showHistory();

