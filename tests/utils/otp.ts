import { queryDB } from "./db";

export async function getOTP(phoneNumb: string){
    const rows = await queryDB(
        'select * from baf."OTP_LOG" ol where "msisdn" = \'' + phoneNumb + '\' order by "DTM_CRT" desc'
    )
    return rows.length > 0 ? rows[0].otp : null
}