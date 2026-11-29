import { expect, test, type Page } from '@playwright/test';

const FORMSPREE = 'https://formspree.io/**';

const desktop = { width: 1280, height: 800 };
const mobile = { width: 390, height: 844 };

const loadAllMedia = async (page: Page): Promise<void> => {
	await page.evaluate(async () => {
		document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
			(img as HTMLImageElement).loading = 'eager';
		});
		await Promise.all(
			Array.from(document.images)
				.filter((img) => !img.complete)
				.map(
					(img) => new Promise((resolve) => img.addEventListener('load', resolve, { once: true }))
				)
		);
		await document.fonts.ready;
	});
};

const scrollInstant = (page: Page, y: number) =>
	page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);

const openPage = async (page: Page): Promise<void> => {
	await page.route('https://www.googletagmanager.com/**', (route) => route.abort());
	await page.route('https://www.loom.com/**', (route) =>
		route.fulfill({ contentType: 'text/html', body: '' })
	);
	await page.goto('/');
	await loadAllMedia(page);
};

const headingTop = async (page: Page, name: string): Promise<number> =>
	(await page.getByRole('heading', { level: 2, name }).boundingBox())?.y ?? -1;

test.describe('behavior', () => {
	test('desktop nav scrolls to sections', async ({ page }) => {
		await page.setViewportSize(desktop);
		await openPage(page);
		const nav = page.locator('header nav').first();
		for (const name of ['About', 'Projects', 'Blog', 'Contact']) {
			await nav.getByRole('button', { name }).click();
			await expect.poll(() => headingTop(page, name), { timeout: 5000 }).toBeGreaterThan(30);
			await expect.poll(() => headingTop(page, name), { timeout: 5000 }).toBeLessThan(120);
		}
	});

	test('header switches style after scrolling past hero', async ({ page }) => {
		await page.setViewportSize(desktop);
		await openPage(page);
		const navButton = page.locator('header nav').first().getByRole('button', { name: 'About' });
		await expect(navButton).toHaveCSS('color', 'rgb(0, 28, 85)');
		await scrollInstant(page, 1400);
		await expect(navButton).toHaveCSS('color', 'rgb(214, 228, 255)');
	});

	test('scroll arrows navigate', async ({ page }) => {
		await page.setViewportSize(desktop);
		await openPage(page);
		await page.getByRole('button', { name: /down arrow/i }).click();
		await expect.poll(() => headingTop(page, 'About')).toBeLessThan(120);
		await page.getByRole('button', { name: /scroll to top/i }).click();
		await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 10000 }).toBe(0);
	});

	test('mobile menu navigates and closes', async ({ page }) => {
		await page.setViewportSize(mobile);
		await openPage(page);
		await page.getByRole('button', { name: /menu/i }).click();
		const menuNav = page.locator('nav:visible').filter({ hasText: 'Projects' }).last();
		await expect(menuNav).toBeVisible();
		await menuNav.getByRole('button', { name: 'Projects' }).click();
		await expect(menuNav).toBeHidden();
		await expect.poll(() => headingTop(page, 'Projects')).toBeLessThan(120);
	});

	test('contact form success', async ({ page }) => {
		await openPage(page);
		await page.route(FORMSPREE, (route) => route.fulfill({ status: 200, json: { ok: true } }));
		await page.getByLabel('Your email').fill('test@example.com');
		await page.getByLabel('Message').fill('Hello');
		await page.getByRole('button', { name: 'Send Message' }).click();
		await expect(page.getByRole('status')).toHaveText(/Thanks for reaching out/);
	});

	test('contact form field and general errors', async ({ page }) => {
		await openPage(page);
		await page.route(FORMSPREE, (route) =>
			route.fulfill({
				status: 422,
				json: { errors: [{ field: 'email', message: 'should be an email' }, { message: 'Nope' }] }
			})
		);
		await page.getByLabel('Your email').fill('test@example.com');
		await page.getByLabel('Message').fill('Hello');
		await page.getByRole('button', { name: 'Send Message' }).click();
		await expect(page.getByText('should be an email')).toBeVisible();
		await expect(page.getByRole('alert')).toHaveText('Nope');
		await expect(page.getByLabel('Your email')).toHaveAttribute('aria-invalid', 'true');
	});
});
