import { test } from "@mobilewright/test";
import { HomePage } from "./pages/Homepage";
import { ActionLogger } from "./utils/actionLogger";
import { BAFPointsPage } from "./pages/BAFPointsPage";

test('Checkin BAF Points', async ({screen})=> {

    const logger = new ActionLogger()
    const homePage = new HomePage(screen)
    const bafPoints = new BAFPointsPage(screen, logger)

    await homePage.BAFPointsbtn().exists()
    await homePage.BAFPointsbtn().tap()

    bafPoints.CheckinBAFPoints()
})