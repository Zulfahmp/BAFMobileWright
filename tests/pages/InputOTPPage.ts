import { Screen } from "mobilewright";
import { getOTP } from "../utils/otp";
import { env } from "../../config/env";

export class InputOTP{
    constructor(private screen: Screen){}

    //Locators
    txtMasukanKodeOTP = ()=> this.screen.getByRole('text', { name: 'Masukkan Kode OTP' })
    
    fieldOTP = ()=> this.screen.getByTestId('textInput')

    txtBerhasil = ()=> this.screen.getByText('Berhasil')
    btnOK = ()=> this.screen.getByLabel('OK')
    
    //Actions
    async inputinOTP(string: String){
        await this.txtMasukanKodeOTP().exists()
        const otp = await getOTP(string.toString())
        console.log('ini OTP nya:' + otp)
        for (let i = 0; i < otp.length; i++){
            await this.fieldOTP().nth(i).fill(otp[i].toString())
            await this.screen.goBack()
        }
        await this.txtBerhasil().exists()
        await this.btnOK().tap()
        
    }

}