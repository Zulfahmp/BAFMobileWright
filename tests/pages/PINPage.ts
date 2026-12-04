import { Screen } from "mobilewright";
import { HomePage } from "./Homepage";
import { ActionLogger } from "../utils/actionLogger";
import { InputOTP } from "./InputOTPPage";
import { env } from "../../config/env";

export class PinPage{
    constructor (private screen: Screen, private logger: ActionLogger){}

    // Locators
    txtAturPIN = ()=> this.screen.getByRole('text', { name: 'Atur PIN' })
    txtBuatPIN = ()=> this.screen.getByRole('text', { name: 'Buat PIN BAF Mobile' })

    txtKonfirmasiPIN = ()=> this.screen.getByRole('text', { name: 'Konfirmasi PIN BAF Mobile' })

    txtMasukanOTP = ()=> this.screen.getByTestId('com.id.bussanautofinance:id/action_bar_root')

    txt2 = ()=> this.screen.getByLabel('2')
    txt0 = ()=> this.screen.getByLabel('0')
    txt8 = ()=> this.screen.getByLabel('8')
    txt9 = ()=> this.screen.getByLabel('9')

    // Actions
    async InputPIN(screen: Screen){
        const home = new HomePage(screen)
        const inputOTPPIN = new InputOTP(screen)

        await this.logger.run(
            'Klik Aktivasi PIN Dari CTA',
            [
                ()=> home.AktivasiPINCTA().exists()   
            ]
        )

        await home.AktivasiPINCTA().tap()

        await this.logger.run(
            'Verify Input PIN Page',
            [
                ()=> this.txtAturPIN().exists(),
                ()=> this.txtBuatPIN().exists()
            ]
        )

        await this.logger.run(
            'Input PIN',
            [
                ()=> this.txt2().tap(),
                ()=> this.txt2().tap(),
                ()=> this.txt0().tap(),
                ()=> this.txt8().tap(),
                ()=> this.txt9().tap(),
                ()=> this.txt8().tap(),
            ]
        )

        await this.logger.run(
            'Input Konfirmasi PIN',
            [
                ()=> this.txtKonfirmasiPIN().exists()
            ]
        )

        await this.logger.run(
            'Setelah Input Konfirmasi PIN',
            [
                ()=> this.txt2().tap(),
                ()=> this.txt2().tap(),
                ()=> this.txt0().tap(),
                ()=> this.txt8().tap(),
                ()=> this.txt9().tap(),
                ()=> this.txt8().tap(),
            ]
        )

        await this.logger.run(
            'Input OTP PIN',
            [
                ()=> this.txtMasukanOTP().exists(),
                ()=> inputOTPPIN.inputinOTP(env.No_Regist)
            ]
        )
        
    }
}