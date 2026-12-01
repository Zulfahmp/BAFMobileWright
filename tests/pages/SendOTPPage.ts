import { Screen } from "mobilewright"

export class SendOTPPage{
    constructor(private screen: Screen){}

    //Locator
    btnKirimOTP = ()=> this.screen.getByTestId('KirimOtp')

    //Action
    async klikSendOTP(){
        //menuggu halaman berikutnya selema 2dtk
        await new Promise(resolve => setTimeout(resolve, 5000))
        const ada = await this.btnKirimOTP().exists()
        await this.screen.tap(198, 1874)
    }
}