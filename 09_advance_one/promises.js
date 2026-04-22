 const promiseOne = new promise(function(resolve, reject){
    //Do an async task 
    //DB calls, cryptography, network 
    setTimeout( function() {
        console.log('Async task is compelete');
        resolve()
    },1000);
 })
 promiseOne.then(function(){
    console.log("promise consumed"); 
 })
 
 const promiseFour = new promise(function(resolve,reject){
    setTimeout(function()  {
        let error = true
        if (!error) {
            resolve ({username: "Muhammad", password: "123" })
        }else{
            reject('ERROR: Something went wrong')
        }
    }, 1000)
 })

promiseFour.then((user) => {
    console.log(user);
    return user.username 
    
 })

 const promiseFive = new promise(function(resolve, reject){
  setTimeout(()  {
    let error = true
    if (!error) { 
      resolve({username: "javascript", password: "321"})
    }else{
        reject('ERROR: js went wrong')
    }
  }, 1000);
 })

 async function consumePromisFive(){
  try {
      const response = await promiseFive
      console.log(response);
  }catch (error) {
     console.log(error);
     
  }
 }
 
 consumePromiseFive()

 async function getAllUsers(){
    try { 
    const response = await fetch ('https://jsonplaceholder.typicode.com/users')
   const data =  response.json()
   console.log(data);
   } catch (error) {
    console.log("E: ", error);
    
   }
 }   