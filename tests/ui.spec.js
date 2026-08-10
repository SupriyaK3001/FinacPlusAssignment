const { test, expect } = require('@playwright/test');
const fs = require('fs');
test('Book Store UI Assignment', async ({ page }) => {
    await page.goto('/');
    await page.getByText('Book Store Application').click();

    const loginButton = page.getByRole('button', { name: 'Login' });
    await expect(loginButton).toBeVisible({ timeout: 10000 });
    await loginButton.click();

    await page.getByPlaceholder('UserName').fill(process.env.DEMOQA_USERNAME);
    await page.getByPlaceholder('Password').fill(process.env.DEMOQA_PASSWORD);

    const submitLogin = page.getByRole('button', { name: 'Login' });
    await expect(submitLogin).toBeVisible({ timeout: 5000 });
    await submitLogin.click();

    const userNameValue = page.locator('#userName-value');
    await expect(userNameValue).toHaveText(process.env.DEMOQA_USERNAME, { timeout: 10000 });
    await expect(page.getByRole('button', { name: 'Log out' })).toBeVisible({ timeout: 5000 });

    await page.getByText('Book Store').click();
    await page.locator('#searchBox').fill('Learning JavaScript Design Patterns');
    await expect(page.getByText('Learning JavaScript Design Patterns')).toBeVisible();

    const bookRow = page.locator('.rt-tr-group').filter({
        hasText: 'Learning JavaScript Design Patterns'
    });
    const title = await bookRow.locator('.rt-td').nth(1).innerText();
    const author = await bookRow.locator('.rt-td').nth(2).innerText();
    const publisher = await bookRow.locator('.rt-td').nth(3).innerText();
    console.log('Title:', title);
    console.log('Author:', author);
    console.log('Publisher:', publisher);
    expect(title).toBe('Learning JavaScript Design Patterns');
    expect(author).toBe('Addy Osmani');
    expect(publisher).toBe("O'Reilly Media");
    const details = `Title: ${title}\nAuthor: ${author}\nPublisher: ${publisher}`;
    fs.writeFileSync('testdata/bookdetails.txt', details);
    await page.getByRole('button', { name: 'Log out' }).click();
});