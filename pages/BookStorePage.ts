import { type Locator, type Page } from '@playwright/test';


// Page -  вкладка браузера
export class BookStorePage {
  constructor(private page: Page) {}

  private getRowByFilter(str: string): Locator{
    return this.page.getByRole('row').filter({hasText: str});
  }

  getRowByAuthor(author: string): Locator {
   return this.getRowByFilter(author);
  }

  getBookByAuthor(nameBook: string, author: string): Locator{
    const row = this.getRowByAuthor(author);
    return row.getByRole('link', {name: nameBook});
  }
}