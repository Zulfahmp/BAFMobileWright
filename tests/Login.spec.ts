import { test, expect } from '@mobilewright/test';
import { LoginPage } from './pages/LoginPage';
import { env } from '../config/env';

test('Login', async ({ screen}) => {

  const loginPage = new LoginPage(screen)

  await expect(screen.getByTestId('btnHomeAkun')).toBeVisible();
  await screen.getByTestId('btnHomeAkun').tap()

  await loginPage.login(
    env.No_HP,
    env.Password,
    screen
  )

});
