import bcrypt from "bcrypt";

export function generateCode(length = 4) {
  const min = Math.pow(10, length - 1);
  const max = Math.pow(10, length) - 1;
  let genCode = String(Math.floor(Math.random() * (max - min + 1)) + min);
  console.log(genCode);
  return genCode;
}

export async function hashCode(code) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(code, salt);
}

export function getExpiry(minutes = 5) {
  const expires = new Date(Date.now() + minutes * 60 * 1000);
  console.log("currunt time  " + new Date(Date.now()));
  console.log(" Code Expires at   " + expires.toISOString());
  return expires;
}

export function getCurruntTime() {
  console.log( new Date(Date.now()).toISOString());
  return new Date(Date.now());
}

export async function checkCode(code, hash) {
  return bcrypt.compare(code, hash);
}

