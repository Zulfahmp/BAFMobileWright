import { Screen } from "mobilewright";
import { ActionLogger } from "../utils/actionLogger";
import { env } from "../../config/env";
import { HomePage } from "./Homepage";

export class InputNIKPage{
    constructor (private screen: Screen, private logger: ActionLogger){}

    txtMasukanNIK = ()=> this.screen.getByRole('text', { name: 'Masukkan NIK' })
    txtMasukanNIKKamu = ()=> this.screen.getByRole('text', { name: 'Masukkan NIK kamu untuk mendapatkan fasilitas di BAF Mobile' })

    etInputNIK = ()=> this.screen.getByRole('textfield')
    btnOK = ()=> this.screen.getByLabel('OK')

    txtKonfirmasiNIK = ()=> this.screen.getByRole('text', { name: 'Konfirmasi NIK' })
    btnOKKonfirmasiNIk = ()=> this.screen.getByLabel('OK')

    txtYeay = ()=> this.screen.getByRole('text', { name: 'Yeay' })
    txtNikKamuBerhasilDisimpan = ()=> this.screen.getByRole('text', { name: 'NIK kamu berhasil disimpan' })
    btnOKBerhasil = ()=> this.screen.getByTestId('OK')

    async InputNIK(screen: Screen){
        const homePage = new HomePage(screen)
        
        await homePage.InputNIKCCTA().tap() 

        await this.logger.run(
            'Verify Input NIK Page',[
                ()=> this.txtMasukanNIK().exists(),
                ()=> this.txtMasukanNIKKamu().exists()
            ]
        )

        await this.logger.run(
            'Input NIK and Tap Button OK',
            [
                ()=> this.etInputNIK().fill(env.Nik),
                ()=> this.screen.goBack()
            ]
        )

        await this.btnOK().tap()

        await this.logger.run(
            'Confirm Input NIK and Tap Button OK',
            [
                ()=> this.txtKonfirmasiNIK().exists()
            ]
        )

        await this.btnOKKonfirmasiNIk().tap()

        await this.logger.run(
            'Success Input NIK',
            [
                ()=> this.txtYeay().exists(),
                ()=> this.txtNikKamuBerhasilDisimpan().exists()
            ]
        )

        await this.btnOKBerhasil().tap()
    }
}