import { getOTP } from "../utils/otp";
import { env } from "../../config/env";

const phone = '082327270735'

// async function main() {
//     const otp = await getOTP(phone)
//     console.log('OTP:', otp)
//     for (let i = 0; i < otp.length; i++){
//         console.log(`this.fieldOTP().nth(${i}).fill(${otp[i]}.toString())`)
//     }   
// }

// main();

// function generateRandomPhone(): string {
//     return '08953638' + Array.from(
//         { length: 4 },
//         () => Math.floor(Math.random() * 10)
//     ).join('');
// }

console.log(env.No_Regist)

console.log(env.No_Regist)
