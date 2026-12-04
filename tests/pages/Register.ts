import { Screen } from "mobilewright";
import { env } from "../../config/env";
import { InputOTP } from "./InputOTPPage";
import { ActionLogger } from "../utils/actionLogger";
import { InputNIKPage } from "./InputNIKPage";

export class Register{
    constructor(private screen: Screen, private logger: ActionLogger){}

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

    txtKonfirmasiNIK = ()=> this.screen.getByRole('text', { name: 'Konfirmasi NIK' })
    btnOKNIK = ()=> this.screen.getByLabel('OK')

    txtNikBerhasilDiSimpan = ()=> this.screen.getByRole('text', { name: 'NIK kamu berhasil disimpan' })
    btnOKSccssNIK = ()=> this.screen.getByTestId('OK')

    async Register(screen: Screen){
        const logger = new ActionLogger()
        const inputOTPRegister = new InputOTP(screen)
        const inputNIK = new InputNIKPage(screen, logger)

        await screen.getByTestId('btnHomeAkun').exists();
        await screen.getByTestId('btnHomeAkun').tap()
        await screen.getByLabel('Daftar').tap()

        await this.logger.run(
            'Verify Register Page 1',
            [
                // Verify text yang ada
                ()=> this.txtRegister().exists(),
                ()=> this.txtHiBAF().exists(),
                ()=> this.txtYuk().exists(),
                ()=> this.txtSemuaKebutuhan().exists()
            ]
        )

        await this.logger.run(
            'Isi Nomor Hp',
            [
                ()=> this.etNoHp().fill(env.No_Regist),
                ()=> this.screen.goBack()
            ]
        )

        await this.logger.run(
            'Pilih Email',
            [
                ()=> this.etEmail().tap(),
                ()=> this.email1().exists(),
                ()=> this.email1().tap(),
                ()=> this.etKodeRef().exists()
            ]
        )

        await this.logger.run(
            'Isi Password',
            [
                ()=> this.etPassword().fill('Bussan@100'),
                ()=> this.screen.goBack()
            ]
        )

        await this.logger.run(
            'Isi Konfirmasi Password',
            [
                ()=> this.etKonfirmasiPass().fill('Bussan@100'),
                ()=> this.screen.goBack()
            ]
        )

        await this.logger.run(
            'Checklist Checkbox TnC',
            [
                ()=> this.cbTnC().tap(),
                ()=> this.btnLanjut().tap()
            ]
        )        

        // Jika popUp Simpan Sandi Ke Google Munculs
        const popUp = await this.gaje().exists() 
        if (popUp == true){
            await this.gaje().tap()
        }else{
            console.log('ga muncul pop up Simpan sandi ke Google')
        }

        await this.logger.run(
            'Verify SendOTP Page',
            [
                ()=> this.txtSelangkahLagi().exists(),
                ()=> this.btnSms().exists(),
                ()=> this.btnWA().exists()
            ]
        )

        await this.logger.run(
            'Klik Button Send OTP By SMS',
            [
                ()=> this.btnSms().tap()
            ]
        )

        await this.logger.run(
            'Input OTP',
            [
                ()=> inputOTPRegister.inputinOTP(env.No_Regist)
            ]
        )

        await this.logger.run(
            'Isi Nama Lengkap',
            [
                ()=> this.etNamaLengkap().exists(),
                ()=> this.etKotaTinggal().exists(),
                ()=> this.etTanggalLahir().exists(),
                ()=> this.etNamaLengkap().fill('MobileWright Automation'),
                ()=> this.screen.goBack()
            ]
        )

        await this.logger.run(
            'Isi Kota Tinggal',
            [
                ()=> this.etKotaTinggal().fill('Bekasi'),
                ()=> this.valueBekasi().exists(),
                ()=> this.screen.goBack(),
                ()=> this.valueBekasi().tap()
            ]
        )

        await this.logger.run(
            'Isi Tanggal Lahir',
            [
                ()=> this.etTanggalLahir().tap(),

                ()=> this.thn().exists(),
                ()=> this.thn().tap(),

                ()=> screen.swipe('down'),
                ()=> this.thn1995().exists(),
                ()=> this.thn1995().tap(),

                ()=> this.tgl22().exists(),
                ()=> this.tgl22().tap(),
                ()=> this.btnOK().tap()
            ]
        )

        await this.logger.run(
            'Checklist Checkbox TnC',
            [
                ()=> this.cbTnc2().tap()
            ]
        )

        await this.logger.run(
            'Klik Button Daftar Dan Berhasil Register',
            [
                ()=> this.btnDaftar().tap(),

                ()=> this.txtYeay().exists(),
                ()=> this.txtSelemat().exists()  
            ]
        )
        await this.btnOK2().tap()
        await this.txtMasukkanNIK().exists()

        // const randomAja = Math.floor(Math.random() *2) + 1;
        // const randomAja = 2
        let randomAja = 2
        console.log(randomAja)

        if (randomAja == 1){
            await this.logger.run(
                'Isi NIK',
                [
                    ()=> this.etMasukkanNIK().fill(env.Nik),
                    ()=> screen.goBack(),
                    ()=> this.btnSelanjutnya().tap(),
                    ()=> this.txtKonfirmasiNIK().exists()
                ]
            )
            await this.btnOKNIK().tap()
            await this.logger.run(
                'Berhasil Input NIK',
                [
                    ()=> this.txtNikBerhasilDiSimpan().exists(),
                ]
            )
            await this.btnOKSccssNIK().tap()            
        }else{
            await this.logger.run(
                'Lewati Isi NIK',
                [
                    ()=> this.btnLewati().tap(),
                    ()=> inputNIK.InputNIK(screen)
                ]
            )
        }
    }
}