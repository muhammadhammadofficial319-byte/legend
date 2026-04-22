
let myname = "My name is Muhammad Hammad son of Abideen bacha"
console.log((myname.length));

let myHeros =  ["thor", "spiderman"]

let heropower = {
   
}
Object.prototype.hitesh = function(){
    console.log("Muhammad is present in all object");
}

Array.prototype.heyhHitesh = function(){
    console.log(`Hitesh says hello`);
}

// myHeros.hitesh(spider)
myHeros.hitesh()
myHeros.heyHitesh()
heropower.heyHitesh()



const User = {
    name: "chai",
    email: "chia@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__TeachingSupport
}

Teacher.__proto__ = User
// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)

let anotherUsername = "ChaiAurCode      "

String.protorype.trueLength = function(){
    console.log(`${this.name}`);
    console.log(`${this.name}`)
    console.log(`True lenght is: ${this.trim().length}`);
    
}

anotherUsername.truelength()
laskfjskaljfkjksfksvaskdfkaf,xvjk








