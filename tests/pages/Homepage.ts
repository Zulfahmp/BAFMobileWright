import { Screen } from "mobilewright";

export class HomePage{
    constructor (private screen: Screen){}

    // Locators
    AktivasiPINCTA = ()=> this.screen.getByRole('text', { name: 'Aktifkan PIN Transaksi Kamu!' })
    BAFPointsbtn = ()=> this.screen.getByTestId('button-paymentCard-point')
    InputNIKCCTA = ()=> this.screen.getByRole('text', { name: 'Masukkan NIK Kamu!' })
    
}