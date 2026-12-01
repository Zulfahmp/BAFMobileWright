import { Device, expect, Screen } from 'mobilewright';
import { SendOTPPage } from './SendOTPPage';
import { InputOTP } from './InputOTPPage';
import { env } from '../../config/env';

export class LoginPage {
    constructor(private screen: Screen) {}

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
        await this.phoneTB().exists()
        await this.passwordTB().exists()
        await this.phoneTB().fill(phone);
        await this.passwordTB().fill(password);
        await this.screen.goBack()
        await this.btnMasuk().exists()
        await this.btnMasuk().tap();
        await this.deviceLock(screen)
    }

    async deviceLock(screen: Screen){
        const lock = await this.txtInformasi().exists()
        const sendOTP = new SendOTPPage(screen)
        const inputOTP = new InputOTP(screen)
        console.log("Status Device Lock : " + lock)
        if (lock == true){
            await this.btnYa().tap()
            await sendOTP.klikSendOTP()
            await inputOTP.inputinOTP(env.No_HP)
        }else{
            await this.txtBerhasil().exists()
            await this.txtAndaBerhasilMasuk().exists()
            await this.btnOK().tap()
        }
    }
}