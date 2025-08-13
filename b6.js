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
class adminAccount extends Account {
    constructor(id, userName, password, isLogin, role) {
        super(id, userName, password, isLogin, role);
    }
    banUser(user) {
        user.status = "banned";
        return `User ${user.userName} has been banned.`;
    }
}
const user2 = new userAccount("2", "user2", "password456", false, "user", "active");
const admin1 = new adminAccount("3", "admin1", "adminpass", false, "admin");
console.log(admin1.banUser(user2));
