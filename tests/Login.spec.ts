import { test, expect } from '@mobilewright/test';
import { LoginPage } from './pages/LoginPage';
import { env } from '../config/env';
import { SendOTPPage } from './pages/SendOTPPage';
import { InputOTP } from './pages/InputOTPPage';
import { resolve } from 'path';

test('app launches and shows home screen', async ({ screen}) => {

  const loginPage = new LoginPage(screen)
  const sendOTP = new SendOTPPage(screen)
  const inputOTP = new InputOTP(screen)

  await expect(screen.getByTestId('btnHomeAkun')).toBeVisible();
  await screen.getByTestId('btnHomeAkun').tap()

  await loginPage.login(
    env.No_HP,
    env.Password
  )

  await loginPage.deviceLock()

  await sendOTP.klikSendOTP()

});
