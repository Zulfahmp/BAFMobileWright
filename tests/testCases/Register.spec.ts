import { test, expect } from "@mobilewright/test";
import { Register } from "../pages/Register";
import { ActionLogger } from "../utils/actionLogger";
import { PDFGenerator } from "../utils/PDFGenerator";

test.use({
    video: 'on',
    screenshot: 'on',
    viewTree: 'on-failure'
})

test('Register', async({screen}) => {
    const logger = new ActionLogger()
    const pdfGenerator = new PDFGenerator()
    const register = new Register(screen, logger)    

    try{
        await expect(screen.getByTestId('btnHomeAkun')).toBeVisible();
        await screen.getByTestId('btnHomeAkun').tap()
        await screen.getByLabel('Daftar').tap()
    
        await register.Register(screen)

      }finally{
        const result = logger.getResults()
    
        const pdf = await pdfGenerator.generate(
          result,
          'TC_Register',
          './reports'
        )
    
        console.log('PDF Report Generated:' , pdf)
      }

})