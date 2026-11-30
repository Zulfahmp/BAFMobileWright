import { Screen } from "mobilewright";
import { getOTP } from "../utils/otp";

export class InputOTP{
    constructor(private screen: Screen){}

    //Locators
    txtMasukanKodeOTP = ()=> this.screen.getByRole('text', { name: 'Masukkan Kode OTP' })
    fieldOTP = ()=> this.screen.getByTestId('textInput').nth(0)
    
    //Actions
    async inputinOTP(){
        await this.txtMasukanKodeOTP().exists()
        
    }

}