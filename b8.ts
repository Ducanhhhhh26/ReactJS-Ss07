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
        this.balance += amount;
        this.history.push(`Nạp ${amount}VND vào lúc ${new Date().toLocaleString()}`);
        console.log(`Nạp tiền thành công, số dư mới là ${this.balance}VND`);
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
class CheckingAccount extends Account{
    private overdraftLimit:number;
    constructor(accountNumber:string,balance:number,overdraftLimit:number){
        super(accountNumber,balance);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền rút phải là số dương.");
            return;
        }
        const  limitedAmount = this.balance + this.overdraftLimit;
        if (amount <=  limitedAmount) {
            this.balance -= amount;
            this.history.push(`Rút ${amount}VND vào lúc ${new Date().toLocaleString()}`);
            console.log(`Rút tiền thành công. Số dư mới là ${this.balance}VND.`);
        } else {
            console.log(`Số tiền rút ${amount}VND vượt quá hạn mức cho phép.`);
        }
    }
}

const checkingAcc = new CheckingAccount('CHK001', 1000000, 500000);
console.log(`Số dư ban đầu: ${checkingAcc.getBalance()}VND`);
console.log('--- Rút 1,200,000VND (sử dụng thấu chi) ---');
checkingAcc.withdraw(1200000); 
console.log(`Số dư hiện tại: ${checkingAcc.getBalance()}VND`);

console.log('\n--- Rút thêm 400,000VND (vượt hạn mức) ---');
checkingAcc.withdraw(400000);
console.log(`Số dư hiện tại: ${checkingAcc.getBalance()}VND`);

checkingAcc.showHistory();