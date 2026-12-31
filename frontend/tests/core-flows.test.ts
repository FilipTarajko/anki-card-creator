import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

async function openPage(page: Page, name: string) {
	await page.getByTestId('app-rail').getByText(name, { exact: true }).click();
}

async function savePreset(page: Page, name: string) {
	await openPage(page, 'presets');
	await page.getByLabel('preset name:').fill(name);
	await page.getByRole('button', { name: 'save preset' }).click();
}

test.beforeEach(async ({ page }) => {
	await page.route('https://en.wiktionary.org/**', (route) => route.abort());
	await page.goto('/');
});

test('a note made from a preset can be exported to Anki', async ({ page }) => {
	await savePreset(page, 'Dutch words');
	await expect(page.getByText('Preset "Dutch words" saved!')).toBeVisible();

	await openPage(page, 'add cards');
	await page.getByRole('button', { name: 'Dutch words' }).click();
	await page.getByLabel('front', { exact: true }).fill('het huis');
	await page.getByLabel('back', { exact: true }).fill('house; home');
	await page.getByRole('option', { name: 'nl', exact: true }).click();
	await page.getByRole('button', { name: 'add card' }).click();
	await expect(page.getByText('Note added!')).toBeVisible();

	// the fields that aren't frozen are cleared for the next note, the frozen ones are kept
	await expect(page.getByLabel('front', { exact: true })).toHaveValue('');
	await expect(page.getByLabel('back', { exact: true })).toHaveValue('');
	await expect(page.getByRole('option', { name: 'nl', exact: true })).toHaveAttribute(
		'aria-selected',
		'true'
	);

	// the deck depends on the theme, the note type and tags are the preset's hidden defaults,
	// and a value with a semicolon is in quotes
	const note = 'Dutch;2X26;AnkiCC test;het huis;"house; home";;;;nl';
	await openPage(page, 'export');
	await expect(page.locator('pre', { hasText: note })).toBeVisible();

	const downloadStarted = page.waitForEvent('download');
	await page.locator('button:has(.fa-download)').click();
	const download = await downloadStarted;
	expect(download.suggestedFilename()).toBe('AnkiCC.txt');
	expect(await readFile((await download.path())!, 'utf8')).toBe(
		`#separator:Semicolon\n#deck column:1\n#notetype column:2\n#tags column:3\n${note}`
	);
});

test('presets and notes are kept after a reload', async ({ page }) => {
	await savePreset(page, 'Dutch words');
	await openPage(page, 'add cards');
	await page.getByRole('button', { name: 'Dutch words' }).click();
	await page.getByLabel('front', { exact: true }).fill('het huis');
	await page.getByRole('button', { name: 'add card' }).click();

	await page.reload();

	await expect(page.getByRole('button', { name: 'Dutch words' })).toBeVisible();
	await openPage(page, 'export');
	await expect(page.locator('pre', { hasText: 'het huis' })).toBeVisible();
});

test('the page loads after a reload right after choosing a preset', async ({ page }) => {
	await savePreset(page, 'Dutch words');
	await openPage(page, 'add cards');
	await page.getByRole('button', { name: 'Dutch words' }).click();

	await page.reload();

	await expect(page.getByLabel('front', { exact: true })).toBeVisible();
});

test("two presets can't have the same name", async ({ page }) => {
	await savePreset(page, 'Dutch words');
	await savePreset(page, 'dutch words ');
	await expect(page.getByText('Preset with this name already exists!')).toBeVisible();

	await openPage(page, 'add cards');
	await expect(page.getByRole('button', { name: 'dutch words' })).toHaveCount(1);
});

test('syncing without an account asks to log in', async ({ page }) => {
	await page.getByRole('button', { name: 'sync all' }).click();
	await expect(page.getByText('Please log in before syncing!')).toBeVisible();
	await page.getByRole('button', { name: 'Go to login page' }).click();
	await expect(page.getByRole('heading', { name: 'Account' })).toBeVisible();
});
