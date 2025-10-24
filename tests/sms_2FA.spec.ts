import { test, expect } from '@playwright/test';
import { default as MailosaurClient } from 'mailosaur';

test('should send SMS code and verify authentication', async ({ page }) => {
  const mailosaur = new MailosaurClient(process.env.MAILOSAUR_API_KEY as string);
  const serverId = '9rnhbudi';
  const testPhone = '+447457416470';

  await page.goto('/auth/sms');
  
  await page.getByRole('textbox', { name: 'phone' }).fill(testPhone);
  await page.getByText('Send SMS Code').click();

  await expect(page.getByText('SMS sent! Enter the verification code.')).toBeVisible();

  const message = await mailosaur.messages.get(serverId, {
    sentTo: testPhone
  });

  const otpMatch = message.text?.body?.match(/\b(\d{6})\b/);
  expect(otpMatch).toBeTruthy();
  const otpCode = otpMatch![1];

  console.log(`OTP code: ${otpCode}`);

  await page.getByRole('textbox', { name: 'otp' }).fill(otpCode);
  await page.getByText('Verify Code').click();

  await expect(page.getByText('Authentication Successful!')).toBeVisible();
});
