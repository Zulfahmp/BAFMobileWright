import { test, expect } from "@mobilewright/test";
import { Register } from "./pages/Register";

test.use({
    video: 'on',
    screenshot: 'on',
    viewTree: 'on-failure'
})

test('Register', async({screen}) => {
    const register = new Register(screen)
    
    await expect(screen.getByTestId('btnHomeAkun')).toBeVisible();
    await screen.getByTestId('btnHomeAkun').tap()
    await screen.getByLabel('Daftar').tap()

    await register.Register(screen)

})