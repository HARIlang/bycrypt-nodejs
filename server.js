const bcrypt = require('bcryptjs');
const sample =   async()=>{
const password = "mukesh@1234";
const hashedPassword = await bcrypt.hash(password,11);   // hashong with salt 
console.log(hashedPassword);
const isMatch =  await bcrypt.compare(password,hashedPassword);   // compare the password and hashed password


console.log(isMatch);    // return the value
}

sample();