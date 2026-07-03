function user(username , isLoggedIn , isLoggedout) {
    this.username = username;
    this.isLoggedIn = isLoggedIn;
    this.isLoggedout = isLoggedout;
    this.greet = function() {
        console.log(`hello ${this.username}`);
    }

    return this
}

const userone = new user("samir" , true , false)
const usertwo = new user("jasim" , false , true )

console.log(JSON.stringify(userone));
userone.greet()
console.log(usertwo);
