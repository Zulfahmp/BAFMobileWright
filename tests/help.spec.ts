import { getOTP } from "./utils/otp";
import { env } from "../config/env";

const phone = '082327270735'

async function main() {
    const otp = await getOTP(phone)
    console.log('OTP:', otp)
    for (let i = 0; i < otp.length; i++){
        console.log(`this.fieldOTP().nth(${i}).fill(${otp[i]}.toString())`)
    }   
}

main();

console.log(env.No_HP)
