import { test } from "@mobilewright/test";
import { ActionLogger } from "../utils/actionLogger";
import { Register } from "../pages/Register";
import { PinPage } from "../pages/PINPage";
import { PDFGenerator } from "../utils/PDFGenerator";

test('Flow End to End', async({screen})=>{

    const logger = new ActionLogger()
    const regist = new Register(screen, logger)
    const pin = new PinPage(screen, logger)
    const pdfGenerator = new PDFGenerator()

    try{
        await regist.Register(screen)

        await pin.InputPIN(screen)

      }finally{
        const result = logger.getResults()
    
        const pdf = await pdfGenerator.generate(
          result,
          'Flow End to End',
          './reports'
        )
    
        console.log('PDF Report Generated:' , pdf)
      }

})