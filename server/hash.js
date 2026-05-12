const bcrypt = require("bcrypt");

async function generateHash() {
  const hash = await bcrypt.hash("123456", 10); // password you want
  console.log(hash);
}

generateHash();