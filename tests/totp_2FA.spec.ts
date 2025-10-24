import { test, expect } from '@playwright/test';
import { default as MailosaurClient } from 'mailosaur';

test('login with authenticator app', async ({ page }) => {
  const mailosaur = new MailosaurClient(process.env.MAILOSAUR_API_KEY as string);
  const serverId = process.env.MAILOSAUR_SERVER_ID;
  const testEmail = `testing-totp@${serverId}.mailosaur.net`;

  await page.goto('/auth/totp');

  await page.getByRole('textbox', { name: 'Email or Phone' }).fill(testEmail);
  await page.getByText('Setup TOTP').click();

  const secretElement = page.locator('code');
  const sharedSecret = await secretElement.textContent() as string;
  
  const otp = await mailosaur.devices.otp(sharedSecret);

  await page.locator('#totpCode').fill(otp.code as string);
  await page.getByRole('button', { name: 'Verify & Complete Setup' }).click();

  await expect(page.getByText('Authentication Successful!')).toBeVisible();
});