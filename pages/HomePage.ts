import { type Page } from '@playwright/test';


// Page -  вкладка браузера
export class HomePage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  async openBookStore() {
    await this.page.getByRole('link', { name: 'Book Store Application' }).click();
  }
}