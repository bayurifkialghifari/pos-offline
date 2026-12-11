import { expect, test } from "@playwright/test"

test("deletes a product category through a confirmation sheet", async ({
  page,
}) => {
  await page.goto("/categories")
  const name = "Kategori Uji " + Date.now()

  await page.getByPlaceholder("Nama kategori baru").fill(name)
  await page.getByRole("button", { name: "Tambah" }).click()
  const label = page.getByText(name, { exact: true })
  await expect(label).toBeVisible()

  const trigger = label
    .locator("..")
    .getByRole("button", { name: "Hapus kategori" })
  const dialog = page.getByRole("dialog", { name: "Hapus kategori?" })

  await trigger.click()
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText(`"${name}" akan dihapus`)
  await dialog.getByRole("button", { name: "Batal" }).click()
  await expect(dialog).toBeHidden()
  await expect(label).toBeVisible()

  await trigger.click()
  await expect(dialog).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()

  await trigger.click()
  await dialog
    .getByRole("button", { name: "Hapus kategori", exact: true })
    .click()
  await expect(dialog).toBeHidden()
  await expect(label).toBeHidden()
})

test("deletes a cashflow category through a confirmation sheet", async ({
  page,
}) => {
  await page.goto("/cashflow/categories")
  const name = "Kas Uji " + Date.now()

  await page.getByPlaceholder("Nama kategori baru").fill(name)
  await page.getByRole("button", { name: "Tambah" }).click()
  const label = page.getByText(name, { exact: true })
  await expect(label).toBeVisible()

  const dialog = page.getByRole("dialog", { name: "Hapus kategori?" })
  await label
    .locator("..")
    .getByRole("button", { name: "Hapus kategori" })
    .click()
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText(`"${name}" akan dihapus`)
  await dialog
    .getByRole("button", { name: "Hapus kategori", exact: true })
    .click()
  await expect(dialog).toBeHidden()
  await expect(label).toBeHidden()
})
