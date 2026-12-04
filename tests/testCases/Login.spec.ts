import { test, expect } from '@mobilewright/test';
import { LoginPage } from '../pages/LoginPage';
import { env } from '../../config/env';
import { ActionLogger } from '../utils/actionLogger';
import { PDFGenerator } from '../utils/PDFGenerator';

test.use({
  video: 'on',
  screenshot: 'on'
})

test('TC_Login', async ({ screen}) => {

  const logger = new ActionLogger()
  const pdfGenerator = new PDFGenerator()
  const loginPage = new LoginPage(screen, logger)

  try{
    await expect(screen.getByTestId('btnHomeAkun')).toBeVisible();
    await screen.getByTestId('btnHomeAkun').tap()

    await loginPage.login(
      env.No_HP,
      env.Password,
      screen
    )

  }finally{
    const result = logger.getResults()

    const pdf = await pdfGenerator.generate(
      result,
      'TC_Login',
      './reports'
    )

    console.log('PDF Report Generated:' , pdf)
  }
});
