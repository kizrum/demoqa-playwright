import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { BookStorePage } from '../pages/BookStorePage';


test("у автора Kyle Simpson указана книга You Don't Know JS", async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.open();
  await homePage.openBookStore();

  const bookStorePage = new BookStorePage(page);
  const book = bookStorePage.getBookByAuthor("You Don't Know JS", 'Kyle Simpson');
  await expect(book).toBeVisible();
});