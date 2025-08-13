class Account {
    public id:string;
    public userName:string
    private password:string;
    public isLogin:boolean;
    public role: string;
    constructor(id:string, userName:string, password:string, isLogin:boolean, role:string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    login(): string {
        return `User ${this.userName} logged in successfully.`;
    }
    logout(): string {
        if (this.isLogin === true) {
            this.isLogin = false;
            return `User ${this.userName} logout success`;
        }else{
             return `User ${this.userName} is not logged in`;
        }
    }
}
class userAccount extends Account {
    status: string;
    constructor(id: string, userName: string, password: string, isLogin: boolean, role: string, status: string) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login(): string {
       if(this.status === "active"){
           this.isLogin = true;
           console.log(super.login());
           return super.login();
        }else{
            console.log(`User ${this.userName} is banned and cannot login`);
            return `User ${this.userName} is banned and cannot login`;
       }
    }
}
class adminAccount extends Account {
    constructor(id: string, userName: string, password: string, isLogin: boolean, role: string) {
        super(id, userName, password, isLogin, role);
    }
    banUser(user: userAccount): string {
        user.status = "banned";
        return `User ${user.userName} has been banned.`;
}                             
}
const user2 = new userAccount("2", "user2", "password456", false, "user", "active");
const admin1 = new adminAccount("3", "admin1", "adminpass", false, "admin");
console.log(admin1.banUser(user2));
