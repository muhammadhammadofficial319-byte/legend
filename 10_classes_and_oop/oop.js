const user = {
    username: "Muhammad hammad", 
    loginCount: 0,
    signedIn: false,

    getUserDetails: function(){
        // console.log("got user detail from brouser");
        // console.log(`Username: ${this.username}`);
        console.log(this);
    }

}

// console.log(user.username);
// console.log(user.getUserDetails());
// console.log(this);

function User(username, loginCount, isLoggedIn) {
    this.Username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn;

    return this;
}

const userOne = new User("muhammad", 13, true)
const userTwo = new User("chai aur coffee", 11, false)

const hello = "shahsawar"
hello.
console.log(userOne);

