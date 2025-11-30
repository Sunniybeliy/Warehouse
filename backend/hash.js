import bcrypt from "bcryptjs";

const pwd = "231125"; // your login password
const hash = bcrypt.hashSync(pwd, 10);

console.log(hash);
