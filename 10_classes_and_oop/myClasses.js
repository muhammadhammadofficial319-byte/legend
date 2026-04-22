class User  {
    constructor (username, email, password) {
        this.username = username 
        this.email = email 
        this.passowrd = password
    }

    encryptPassword(){
        return `${this.passowrd}abc`
    }
    changeUsername(){
        return `${this.username.toUpperCase()}`
    }
}

const chai = new User ("chai", "chai@gmail.chai", "321")

console.log(chai.encryptPassword());
console.log(chai.changeUsername());

//behind the scene

function User  (username, email, passowrd){
       this.username = username 
        this.email = email 
        this.passowrd = passowrd

}
     
    User.prototype.encryptPassword = function(){
        return `${this.password}abc`
    }
    User.prototype.changeUsername = function(){
        return `${this.username.toUppereCase()}`
    }
       
    const tea = new User ("tea", "tea@gmail.com", "123")
    console.log(tea.encryptPassword());
    console.log(tea.changeUsername());
     
    
    
    

        