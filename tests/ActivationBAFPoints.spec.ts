import { test } from "@mobilewright/test";
import { HomePage } from "./pages/Homepage";
import { BAFPointsPage } from "./pages/BAFPointsPage";
import { ActionLogger } from "./utils/actionLogger";

test('Aktivasi BAF Points', async({ screen }) => {

    const logger = new ActionLogger()
    const homePage = new HomePage(screen)
    const bafPoints = new BAFPointsPage(screen, logger)

    await homePage.BAFPointsbtn().exists()
    await homePage.BAFPointsbtn().tap()

    await bafPoints.BafPoints()
})