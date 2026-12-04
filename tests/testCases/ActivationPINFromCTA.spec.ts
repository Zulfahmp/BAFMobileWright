import { test } from "@mobilewright/test";
import { Screen } from "mobilewright";
import { ActionLogger } from "../utils/actionLogger";
import { PDFGenerator } from "../utils/PDFGenerator";
import { PinPage } from "../pages/PINPage";

test.use({
  video: 'on',
  screenshot: 'on'
})

test ('TC_AktivasiPIN', async ({screen}) => {

    const logger = new ActionLogger()
    const pdfGenerator = new PDFGenerator()
    const pinPage = new PinPage(screen, logger)

    try{
        await pinPage.InputPIN(screen)

      }finally{
        const result = logger.getResults()
    
        const pdf = await pdfGenerator.generate(
          result,
          'TC_AktivasiPIN',
          './reports'
        )
    
        console.log('PDF Report Generated:' , pdf)
      }
})