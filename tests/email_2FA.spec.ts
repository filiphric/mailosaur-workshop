import { test, expect } from '@playwright/test';
import { default as MailosaurClient } from 'mailosaur';

test('should send a magic link to the email address', async ({ page }) => {
  const mailosaur = new MailosaurClient(process.env.MAILOSAUR_API_KEY as string);
  const serverId = '9rnhbudi';
  const testEmail = 'filip@9rnhbudi.mailosaur.io';

  await page.goto('/auth/magic-link');
  
  await page.getByRole('textbox', { name: 'email' }).fill(testEmail);
  await page.getByText('Send Magic Link').click();

  const message = await mailosaur.messages.get(serverId, {
    sentTo: testEmail
  });

  const link = message.html?.links?.[0]?.href;

  await page.goto(link as string);
  
  await expect(page.getByText('Authentication Successful!')).toBeVisible();
});