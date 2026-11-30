import { getOTP } from "./utils/otp";
import { env } from "../config/env";

const phone = '082327270735'

async function main() {
    const otp = await getOTP(phone)
    console.log('OTP:', otp)   
}

main();

console.log(env.No_HP)
