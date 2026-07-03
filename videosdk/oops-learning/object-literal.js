const user = {
    firstName: "Sagar",
    lastName: "Shinde",
    role: "Admin",
    age: 22,
    address: "Pune",
    isLoggedIn: false,
    login() {
        this.isLoggedIn = true;
    },
    logout() {
        this.isLoggedIn = false;
    },
    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }
}

console.log(user);
console.log(user.getFullName());
user.login();
console.log(user.isLoggedIn);
user.logout();
console.log(user.isLoggedIn);
user.address = "Mumbai";
console.log(user.address);