"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    id;
    userName;
    password;
    isLogin;
    role;
    constructor(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    // Phương thức đăng nhập (login)
    login() {
        return `User ${this.userName} logged in successfully.`;
    }
    logout() {
        if (this.isLogin === true) {
            this.isLogin = false;
            return `User ${this.userName} logout success`;
        }
        else {
            return `User ${this.userName} is not logged in`;
        }
    }
}
class userAccount extends Account {
    status;
    ;
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login() {
        if (this.status === "active") {
            this.isLogin = true;
            console.log(super.login());
            return super.login();
        }
        else {
            console.log(`User ${this.userName} is banned and cannot login`);
            return `User ${this.userName} is banned and cannot login`;
        }
    }
}
const user1 = new userAccount("1", "user1", "password123", false, "user", "active");
user1.login();
console.log(user1.logout());
