import { test } from "@mobilewright/test";
import { HomePage } from "../pages/Homepage";
import { ActionLogger } from "../utils/actionLogger";
import { BAFPointsPage } from "../pages/BAFPointsPage";
import { PDFGenerator } from "../utils/PDFGenerator";

test.use({
    video: 'on',
    screenshot: 'on'
})

test('Checkin BAF Points', async ({screen})=> {

    const logger = new ActionLogger()
    const homePage = new HomePage(screen)
    const bafPoints = new BAFPointsPage(screen, logger)
    const pdfGenerator = new PDFGenerator()

    await homePage.BAFPointsbtn().exists()
    await homePage.BAFPointsbtn().tap()

    try{
        await bafPoints.CheckinBAFPoints()
      }finally{
        const result = logger.getResults()
    
        const pdf = await pdfGenerator.generate(
          result,
          'TC_Checkin_BAF_Points',
          './reports'
        )
    
        console.log('PDF Report Generated:' , pdf)
      }
})