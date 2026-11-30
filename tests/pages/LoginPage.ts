import { Device, expect, Screen } from 'mobilewright';

export class LoginPage {
    constructor(private screen: Screen) {}

    //Locator
    phoneTB = ()=> this.screen.getByType('android.widget.EditText').nth(0)
    passwordTB = ()=> this.screen.getByType('android.widget.EditText').nth(1)
    rememberCB = ()=> this.screen.getByType('//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup[7]')
    fgPassword = ()=> this.screen.getByRole('text', {name: 'Lupa Password'})
    btnMasuk = ()=> this.screen.getByLabel('Masuk')

    txtInformasi = ()=> this.screen.getByText('Informasi')
    btnTidak = ()=> this.screen.getByLabel('Tidak')
    btnYa = ()=> this.screen.getByLabel('Ya')

    // Action
    async login(phone: string, password: string) {
        const exist = await this.phoneTB().exists()
        console.log(exist)
        const exist2 = await this.passwordTB().exists()
        console.log(exist2)
        await this.phoneTB().fill(phone);
        await this.passwordTB().fill(password);
        await this.screen.goBack()
        await this.btnMasuk().exists()
        await this.btnMasuk().tap();
    }

    async deviceLock(){
        const lock = await this.txtInformasi().exists()
        console.log("Status Device Lock : " + lock)
        if (lock == true){
            await this.btnYa().tap()
        }else{

        }
    }
}