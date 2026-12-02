import { Screen } from "mobilewright";
import { env } from "../../config/env";
import { getOTP } from "../utils/otp";
import { InputOTP } from "./InputOTPPage";

export class Register{
    constructor(private screen: Screen){}

    //Locators
    txtRegister = ()=> this.screen.getByRole('text', { name: 'Registrasi' })
    txtHiBAF = ()=> this.screen.getByRole('text', { name: 'Hi BAF Friends,' })
    txtYuk = ()=> this.screen.getByRole('text', { name: 'Yuk Registrasi BAF Mobile!' })
    txtSemuaKebutuhan = ()=> this.screen.getByRole('text', { name: 'Semua Kebutuhanmu Tersedia di Sini' })

    etNoHp = ()=> this.screen.getByRole('textfield').nth(0)
    etEmail = ()=> this.screen.getByRole('textfield').nth(1)
    email1 = ()=> this.screen.getByTestId('com.google.android.gms:id/container').nth(0)
    etKodeRef = ()=> this.screen.getByRole('textfield').nth(2)
    etPassword = ()=> this.screen.getByRole('textfield').nth(3)
    etKonfirmasiPass = ()=> this.screen.getByRole('textfield').nth(4)

    cbTnC = ()=> this.screen.getByType('android.view.ViewGroup').nth(1)
    btnLanjut = ()=> this.screen.getByLabel('Lanjut')

    gaje = ()=> this.screen.getByTestId('android:id/autofill_save_no')

    txtSelangkahLagi = ()=> this.screen.getByRole('text', { name: 'Selangkah Lagi\nDaftar BAF Mobile!' })
    btnSms = ()=> this.screen.getByTestId('KirimOtpSMS')
    btnWA = ()=> this.screen.getByTestId('KirimOtpWhatsapp')

    etNamaLengkap = ()=> this.screen.getByRole('textfield').nth(0)
    etKotaTinggal = ()=> this.screen.getByRole('textfield').nth(1)
    valueBekasi = ()=> this.screen.getByLabel('KOTA BEKASI')
    etTanggalLahir = ()=> this.screen.getByLabel('Tanggal Lahir')

    thn = ()=> this.screen.getByTestId('android:id/date_picker_header_year')
    thn1995 = ()=> this.screen.getByRole('text', { name: '1995' })

    tgl22 = ()=> this.screen.getByLabel('22 Desember 1995')
    btnOK = ()=> this.screen.getByRole('button', { name: 'OKE' })

    cbTnc2 = ()=> this.screen.getByType('android.view.ViewGroup').nth(2)
    btnDaftar = ()=> this.screen.getByLabel('Daftar')

    txtYeay = ()=> this.screen.getByRole('text', { name: 'Yeay' })
    txtSelemat = ()=> this.screen.getByRole('text', { name: 'Selamat! Pendaftaran akunmu di BAF Mobile sudah berhasil' })
    btnOK2 = ()=> this.screen.getByLabel('OK') 

    txtMasukkanNIK = ()=> this.screen.getByRole('text', { name: 'Masukkan NIK' })
    etMasukkanNIK = ()=> this.screen.getByRole('textfield')

    btnSelanjutnya = ()=> this.screen.getByLabel('Selanjutnya')
    btnLewati = ()=> this.screen.getByRole('text', { name: 'LEWATI' })

    async Register(screen: Screen){
        // Verify text yang ada
        await this.txtRegister().exists()
        await this.txtHiBAF().exists()
        await this.txtYuk().exists()
        await this.txtSemuaKebutuhan().exists()

        // Isi No Hp dan Password
        await this.etNoHp().fill(env.No_Regist)
        await this.screen.goBack()
        await this.etEmail().tap()
        await this.email1().exists()
        await this.email1().tap()
        await this.etKodeRef().exists()
        await this.etPassword().fill('Bussan@100')
        await this.screen.goBack()
        await this.etKonfirmasiPass().fill('Bussan@100')
        await this.screen.goBack()
        await this.screen.screenshot({path: 'screenshot/step-02.png'})

        // Tap Checkbox Tnc dan Button Lanjut
        await this.cbTnC().tap()
        await this.btnLanjut().tap()

        // Jika popUp Simpan Sandi Ke Google Munculs
        const popUp = await this.gaje().exists() 
        if (popUp == true){
            await this.gaje().tap()
        }else{
            console.log('ga muncul pop up Simpan sandi ke Google')
        }

        // Verify text yang ada
        await this.txtSelangkahLagi().exists()
        await this.btnSms().exists()
        await this.btnWA().exists()

        // Tap button SMS
        await this.btnSms().tap()

        // Isi OTP
        const inputOTPRegister = new InputOTP(screen)
        await inputOTPRegister.inputinOTP(env.No_Regist)

        // Isi Nama Lengkap dll
        await this.etNamaLengkap().exists()
        await this.etKotaTinggal().exists()
        await this.etTanggalLahir().exists()

        await this.etNamaLengkap().fill('MobileWright Automation')
        await this.screen.goBack()
        await this.etKotaTinggal().fill('Bekasi')
        await this.valueBekasi().exists()
        await this.screen.goBack()
        await this.valueBekasi().tap()
        await this.etTanggalLahir().tap()

        await this.thn().exists()
        await this.thn().tap()

        await screen.swipe('down')
        await this.thn1995().exists()
        await this.thn1995().tap()

        await this.tgl22().exists()
        await this.tgl22().tap()
        await this.btnOK().tap()

        await this.cbTnc2().tap()
        await this.btnDaftar().tap()

        await this.txtYeay().exists()
        await this.txtSelemat().exists()
        await this.btnOK2().tap()

        await this.txtMasukkanNIK().exists()

        const randomAja = Math.floor(Math.random() *2) + 1;
        console.log(randomAja)

        if (randomAja == 1){
            await this.etMasukkanNIK().fill(env.Nik)
            await screen.goBack()
            await this.btnSelanjutnya().tap()
        }else{
            await this.btnLewati().tap()
        }


    }
}