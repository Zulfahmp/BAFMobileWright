import { Screen } from "mobilewright";
import { ActionLogger } from "../utils/actionLogger";

export class BAFPointsPage{
    constructor (private screen: Screen, private logger: ActionLogger){}

    txtHeadTncBAFPoints = ()=> this.screen.getByRole('text', { name: 'Syarat & Ketentuan BAF Points' })
    txtIsiTnC = ()=> this.screen.getByType('android.widget.TextView').nth(1)

    btnSetuju = ()=> this.screen.getByLabel('Setuju')

    txtBerhasil = ()=> this.screen.getByRole('text', { name: 'Berhasil' })
    txtBerhasilAnda = ()=> this.screen.getByRole('text', { name: 'Berhasil! Anda telah setuju untuk menggunakan BAF Points' })
    btnOK = ()=> this.screen.getByLabel('OK')

    btnCheckIn = ()=> this.screen.getByLabel('Check In Hari Ini Yuk!')
    btnTukarKeCicilan = ()=> this.screen.getByLabel('Tukar Points\nke Cicilan')
    btnVoucherSaya = ()=> this.screen.getByLabel('Voucher\nSaya')
    btnKatalogVoucher = ()=> this.screen.getByLabel('Katalog\nVoucher')
    txtCheckinBerhasil = ()=> this.screen.getByRole('text', { name: 'Check-In berhasil, silakan periksa point Anda' })

    async BafPoints(){
        await this.logger.run(
            'Verify TnC Page BAF Points',
            [
                ()=> this.txtHeadTncBAFPoints().exists(),
                ()=> this.txtIsiTnC().exists()
            ]
        )

        await this.btnSetuju().tap()

        await this.logger.run(
            'After Klik Button Setuju',
            [
                ()=> this.txtBerhasil().exists(),
                ()=> this.txtBerhasilAnda().exists()
            ]
        )

        await this.btnOK().tap()
    }

    async CheckinBAFPoints(){
        await this.logger.run(
            'Verify BAF Points Checkin Page',
            [
                ()=> this.btnCheckIn().exists()
            ]
        )

        await this.btnCheckIn().tap()

        await this.logger.run(
            'Success Checkin',
            [
                ()=> this.txtBerhasil().exists(),
                ()=> this.txtCheckinBerhasil().exists()
            ]
        )

        await this.btnOK().tap()
    }

}