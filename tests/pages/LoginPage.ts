import { Device, expect, Screen } from 'mobilewright';
import { SendOTPPage } from './SendOTPPage';
import { InputOTP } from './InputOTPPage';
import { env } from '../../config/env';
import { ActionLogger } from '../utils/ActionLogger';

export class LoginPage {
    constructor(private screen: Screen, private logger: ActionLogger) {}

    //Locator
    phoneTB = ()=> this.screen.getByType('android.widget.EditText').nth(0)
    passwordTB = ()=> this.screen.getByType('android.widget.EditText').nth(1)
    rememberCB = ()=> this.screen.getByType('//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup[7]')
    fgPassword = ()=> this.screen.getByRole('text', {name: 'Lupa Password'})
    btnMasuk = ()=> this.screen.getByLabel('Masuk')

    txtBerhasil = ()=> this.screen.getByText('Berhasil')
    txtAndaBerhasilMasuk = ()=> this.screen.getByText('Anda Berhasil Masuk')
    btnOK = ()=> this.screen.getByLabel('OK')

    txtInformasi = ()=> this.screen.getByText('Informasi')
    btnTidak = ()=> this.screen.getByLabel('Tidak')
    btnYa = ()=> this.screen.getByLabel('Ya')

    // Action    
    async login(phone: string, password: string, screen: Screen) {
        await this.logger.run(
            'Fill Phone Number And Password',
            [
                ()=> this.phoneTB().exists(),
                ()=> this.passwordTB().exists(),
                ()=> this.phoneTB().fill(phone),
                ()=> this.passwordTB().fill(password),
                ()=> this.screen.goBack(),
                ()=> this.btnMasuk().exists(),
                ()=> this.btnMasuk().tap(),
                ()=> this.deviceLock(screen)
            ]
        )
    }

    async deviceLock(screen: Screen){
        const lock = await this.txtInformasi().exists()
        const sendOTP = new SendOTPPage(screen)
        const inputOTP = new InputOTP(screen)
        console.log("Status Device Lock : " + lock)
        if (lock == true){
            await this.logger.run(
                'Device Lock',
                [
                    ()=> this.btnYa().tap(),
                    ()=> sendOTP.klikSendOTP(),
                    ()=> inputOTP.inputinOTP(env.No_HP)
                ]
            )
        }else{
            await this.logger.run(
                'Success Login',
                [
                    ()=> this.txtBerhasil().exists(),
                    ()=> this.txtAndaBerhasilMasuk().exists(),
                    ()=> this.btnOK().tap()
                ]
            )
        }
    }
}