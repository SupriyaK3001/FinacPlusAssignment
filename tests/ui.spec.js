const { test, expect } = require('@playwright/test');
const fs = require('fs');
test('Book Store UI Assignment', async ({ page }) => {
    await page.goto('/');
    await page.getByText('Book Store Application').click();
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByPlaceholder('UserName').fill(process.env.DEMOQA_USERNAME);
    await page.getByPlaceholder('Password').fill(process.env.DEMOQA_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(
    page.locator('#userName-value')).toHaveText(process.env.DEMOQA_USERNAME);
    await expect(page.getByRole('button', { name: 'Log out' })).toBeVisible();
    await page.getByText('Book Store').click();
    await page.locator('#searchBox').fill('Learning JavaScript Design Patterns');
    await expect(
        page.getByText('Learning JavaScript Design Patterns')).toBeVisible();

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
    const details =
        'Title: ${title}\n' +
        'Author: ${author}\n' +
        'Publisher: ${publisher}';
    fs.writeFileSync('bookdetails.txt', details)
    await page.getByRole('button', { name: 'Log out' }).click();
});