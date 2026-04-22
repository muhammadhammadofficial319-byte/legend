class User {
    constructor(username){
        this.username = username
    }

 
LogMe(){
    console.log(`USERNAME is ${this.username}`);
    
}
}

input: num = [2, 7, 11, 15],  target = 9
output: [0, 1]

function input(){
    
}



class Teacher extends User{
    constructor (username, eamil, passoword){
      super(username)
      this.email = email
      this.password = password
      }
      addCourse(){
              
        console.log(`A new course was added by ${this.username}`);
      }
}