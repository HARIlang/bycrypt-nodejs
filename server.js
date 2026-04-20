const bcrypt = require('bcryptjs');
const sample =   async()=>{
const password = "123";
const hashedPassword = await bcrypt.hash(password,11);
console.log(hashedPassword);

}

sample()