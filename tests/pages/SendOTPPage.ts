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
        console.log("kan : "+ada)
        console.log('element:' + this.btnKirimOTP())
        console.log('visible:' + this.btnKirimOTP().isVisible())
        console.log('enable:' + this.btnKirimOTP().isEnabled())
        const bounds = await this.btnKirimOTP().boundingBox()
        console.log('Bounding box:', JSON.stringify(bounds, null, 2))
        await this.screen.tap(198, 1874)
    }
}