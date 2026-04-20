const crypto = require('crypto');     // importing the default package form the node js
const test = (password)=>{

    return crypto
    .createHash('sha256')   // hashing machine
    .update(password)    // update the password to the with the hash
    .digest('hex');   // in hexadecimal value
    





}
const password = '123'    

console.log(test(password));     // passing the password variable as the argument
console.log(test(password))

//  two hashes are generated with the same value hence they don't add the salt