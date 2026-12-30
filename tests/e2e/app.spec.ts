import { test, expect } from "@playwright/test";

test("redirects unauthenticated user to login and signs in with demo account", async ({
  page,
}) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login/);

  await page.getByRole("button", { name: /Fill Demo Credentials/i }).click();
  await page.getByRole("button", { name: /Sign In/i }).click();

  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.getByRole("heading", { name: /Dashboard Overview/i })).toBeVisible();
});
