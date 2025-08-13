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

    // Phương thức đăng nhập (login)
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
    // Phương thức thay đổi mật khẩu
}
class userAccount extends Account {
    status: string;;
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
const user1 = new userAccount("1", "user1", "password123", false, "user","active");
user1.login();
console.log(user1.logout());
    